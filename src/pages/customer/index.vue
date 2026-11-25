<template>
  <view>
    <view class="header" :class="{ 'header-with-bg': showHeaderBg }">
      <view class="title-wrapper">
        <view class="headLogo" @click="goBack" v-if="enterinto === 2">
          <image class="logo" :src="logoSrc" mode="aspectFit" />
        </view>
        <view class="headLogo1" @click="goBack" v-if="enterinto === 1">
          <image class="logo" :src="logoSrc" mode="aspectFit" />
        </view>
        <view class="title">{{ serviceName }}</view>
      </view>
    </view>
    <view class="content-img">
      <!-- <rich-text class="activity" :nodes="richText" type="text"></rich-text> -->
      <mp-html :content="richText" @imgtap="previewImage"></mp-html>
      <!-- 显示接收到的服务描述参数 -->
      <view v-if="serviceDescription" class="service-description">
        <text>服务描述: {{ serviceDescription }}</text>
      </view>
    </view>
    <view style="height: 150rpx"></view>
    <view class="btns">
      <view class="btn-row">
        <button
          v-if="targetAppId"
          class="action-btn action-btn-primary"
          @click="handleExperience"
        >
          立即体验
        </button>
        <button
          class="action-btn action-btn-contact"
          :class="{ 'action-btn-block': !targetAppId }"
          show-message-card="true"
          open-type="contact"
          bindcontact="handleContact"
        >
          联系客服
        </button>
      </view>
    </view>
  </view>
  <BackHome />
  <ShareFloatBtn />
</template>

<script setup>
import { ref, computed } from "vue";
import {
  onPageScroll,
  onShow,
  onUnload,
  onShareAppMessage,
  onShareTimeline,
  onLoad,
} from "@dcloudio/uni-app";
import basePoint from "@/utils/basePoint.js";
import mpHtml from "uni-app-mp-html/components/mp-html/mp-html.vue";
import { getservice } from "@/api/activity.js";
import { useSecondaryPageGate } from "@/utils/authGuard.js";

useSecondaryPageGate("pages/customer/index");

// 定义响应式数据
const serviceDescription = ref("");
const richText = ref("");
const serviceName = ref("");
const currentServiceId = ref("");
const logoSrc = ref("");
const enterinto = ref(1);

// 跳转目标小程序时携带的租户 ID
const TENANT_ID = "309485";

// serviceId → 目标小程序 appid + 落地页路径映射
// path 为空表示不指定页面、直接打开目标小程序首页（CRM / AI 工具不携带 tenantId）
const MINI_APP_MAP = {
  22: { appId: "wx1df89e340decbc7a", path: "pages/home/index" }, // 门店系统
  17: { appId: "wx69ea94f1b7b242c8", path: "" }, // CRM 系统（不携带 tenantId）
  18: { appId: "wxcfa9a0762889c1fb", path: "pages/index/index" }, // 请帖获客系统
  19: { appId: "wx10300d0f6a63c28b", path: "" }, // AI 工具（不携带 tenantId）
};

// 当前服务对应的小程序，无映射则不展示“立即体验”
const targetMiniApp = computed(() => MINI_APP_MAP[currentServiceId.value] || null);
const targetAppId = computed(() => targetMiniApp.value?.appId || "");
const targetPath = computed(() => targetMiniApp.value?.path || "");

// 跳转对应小程序；门店 / 请帖小程序携带 tenantId
const handleExperience = () => {
  const appId = targetAppId.value;
  if (!appId) return;
  const path = targetPath.value ? `${targetPath.value}?tenantId=${TENANT_ID}` : "";
  uni.navigateToMiniProgram({
    appId,
    path,
    fail: (err) => {
      uni.showToast({ title: "打开失败，请稍后重试", icon: "none" });
      console.error("navigateToMiniProgram fail", err);
    },
  });
};

onShareAppMessage(() => {
  return {
    title: serviceName.value,
    path: `/pages/customer/index?serviceId=${currentServiceId.value}`,
  };
});

onShareTimeline(() => {
  return {
    title: serviceName.value,
    query: `serviceId=${currentServiceId.value}`,
  };
});
// 支持图片预览
// const previewImage = (e) => {
//   uni.previewImage({
//     current: e.detail.src,
//     urls: e.detail.imgs,
//   });
// };
let trackingTask = null;

const getTracking = async () => {
  trackingTask = basePoint.trackingStart({
    visitModule: "产品服务",
    visitContent: serviceName.value,
  });
  await trackingTask;
};

onUnload(async () => {
  const trackingId = await trackingTask;
  trackingTask = null;
  if (trackingId) {
    await basePoint.trackingEnd({ id: trackingId });
  }
});
// 页面加载时获取参数
onLoad((options) => {
  const pages = getCurrentPages();
  if (pages.length === 1) {
    logoSrc.value =
      "http://cdn.xiaodingdang1.com/2026/01/13/93e1ddecd5504aacbb31d21afc6bda1f.png";
    enterinto.value = 1;
  } else {
    logoSrc.value =
      "http://cdn.xiaodingdang1.com/2025/10/22/5f4330db13db494d938cb202b88dfaa2.png";
    enterinto.value = 2;
  }

  // 获取页面参数
  if (options && options.serviceId) {
    const serviceId = options.serviceId;
    currentServiceId.value = serviceId;
    getservice({ newsId: serviceId }).then((res) => {
      if (res && res.data) {
        serviceName.value = res.data.serviceName;
        processContent(res.data.serviceDescription);
      }
    });
  }
  // 兼容旧逻辑或从其他参数解析（如果有必要可在此恢复）

  getTracking();
});

const processContent = (content) => {
  // 处理图片样式
  richText.value = content
    .replace(/<img[^>]*>/gi, function (match, capture) {
      return match.replace(/style=".*"/gi, "").replace(/style='.*'/gi, "");
    })
    .replace(/\<img/gi, '<img style="width:100%;height:auto;display:block;"');
};

// 返回上一页
const goBack = () => {
  const pages = getCurrentPages();
  if (pages.length > 1) {
    uni.navigateBack();
  } else {
    uni.switchTab({
      url: "/pages/index/index",
    });
  }
};
</script>

<style>
.content-img {
  width: 750rpx;
  margin-top: 150rpx;
}
.content-img image {
  width: 100%;
}
.service-description {
  padding: 20rpx;
  margin: 20rpx;
  background-color: #f5f5f5;
  border-radius: 10rpx;
}
.service-description text {
  font-size: 28rpx;
  color: #333;
}
.header {
  padding: 110rpx 0rpx 30rpx 0rpx;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 999;
  transition: background-color 0.3s ease;
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10rpx);
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.header-with-bg {
  background-color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10rpx);
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.title-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
}
.headLogo {
  border-radius: 100rpx;
  width: 62rpx;
  height: 62rpx;
  position: absolute;
}
.headLogo1 {
  border-radius: 100rpx;
  width: 40rpx;
  height: 42rpx;
  position: absolute;
  left: 30rpx;
}
.logo {
  width: 100%;
  height: 100%;
}

.title {
  font-size: 28rpx;
  font-weight: bold;
  color: #313131;
  margin: 0 auto;
}
.btns {
  background: #fff;
  width: 100%;
  padding: 20rpx 0 50rpx 0;
  position: fixed;
  bottom: 0;
}
.btn-row {
  display: flex;
  align-items: center;
  gap: 24rpx;
  width: 90vw;
  margin: 20rpx auto;
}
.action-btn {
  flex: 1;
  height: 88rpx;
  font-size: 32rpx;
  text-align: center;
  line-height: 88rpx;
  border-radius: 20rpx;
  padding: 0;
  margin: 0;
}
.action-btn::after {
  border: none;
}
.action-btn-primary {
  background: #2f6cf4;
  color: #fff;
}
.action-btn-contact {
  background: #eef2fb;
  color: #2f6cf4;
}
/* 无“立即体验”时，联系客服占满整行 */
.action-btn-block {
  background: #2f6cf4;
  color: #fff;
}
.viewmore {
  display: flex;
  justify-content: center;
  background: #f3f5fb;
  border-radius: 8rpx;
  width: 100%;
  height: 72rpx;
  color: #313131;
  font-size: 30rpx;
  line-height: 72rpx;
  margin: 28rpx 0 60rpx 0;
}
</style>
