<template>
  <view class="customer-page">
    <view
      class="header"
      :class="{ 'header-with-bg': showHeaderBg }"
      :style="{ paddingTop: `${statusBarHeight}px`, height: `${headerHeight}px` }"
    >
      <view class="title-wrapper" :style="{ height: `${navContentHeight}px` }">
        <view class="headLogo" @click="goBack" v-if="enterinto === 2">
          <image class="logo" :src="logoSrc" mode="aspectFit" />
        </view>
        <view class="headLogo1" @click="goBack" v-if="enterinto === 1">
          <image class="logo" :src="logoSrc" mode="aspectFit" />
        </view>
        <view class="title">{{ serviceName }}</view>
      </view>
    </view>

    <!-- 业务管理系统专属展示（serviceId=17） -->
    <view
      v-if="isBusinessSystem"
      class="business-system"
      :style="{ paddingTop: `${headerHeight}px` }"
    >
      <view class="biz-segment-list">
        <image
          v-for="(segment, index) in BUSINESS_SYSTEM_DETAIL.heroSegments"
          :key="segment.url"
          class="biz-segment-image"
          :src="segment.url"
          :style="{ height: `${(segment.height * 750) / BUSINESS_SYSTEM_DETAIL.width}rpx` }"
          :aria-label="`业务管理系统介绍第${index + 1}部分`"
          mode="scaleToFill"
        />
      </view>

      <view id="biz-tabs-anchor" class="biz-tabs-anchor"></view>
      <view
        class="biz-tabs-sticky"
        :class="{ 'biz-tabs-sticky--stuck': isTabsStuck }"
        :style="{ top: `${headerHeight}px` }"
      >
        <view class="biz-tabs">
          <view
            v-for="tab in BUSINESS_SYSTEM_DETAIL.tabs"
            :id="`biz-tab-${tab.key}`"
            :key="tab.key"
            class="biz-tab-item"
            :class="{ 'biz-tab-item--active': activeTabKey === tab.key }"
            role="tab"
            :aria-selected="activeTabKey === tab.key"
            @tap="handleTabChange(tab.key)"
          >
            <text class="biz-tab-label">{{ tab.label }}</text>
          </view>
        </view>
      </view>

      <view class="biz-segment-list biz-segment-list--content">
        <image
          v-for="(segment, index) in activeTabSegments"
          :key="segment.url"
          class="biz-segment-image"
          :src="segment.url"
          :style="{ height: `${(segment.height * 750) / BUSINESS_SYSTEM_DETAIL.width}rpx` }"
          :lazy-load="index > 1"
          :aria-label="`${activeTabLabel}第${index + 1}部分`"
          mode="scaleToFill"
        />
      </view>
    </view>

    <!-- 其他服务维持原接口富文本展示 -->
    <view
      v-else
      class="content-img"
      :style="{ marginTop: `${headerHeight}px` }"
    >
      <!-- <rich-text class="activity" :nodes="richText" type="text"></rich-text> -->
      <mp-html :content="richText" @imgtap="previewImage"></mp-html>
      <!-- 显示接收到的服务描述参数 -->
      <view v-if="serviceDescription" class="service-description">
        <text>服务描述: {{ serviceDescription }}</text>
      </view>
    </view>

    <view class="bottom-spacer"></view>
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
import { onShareAppMessage, onShareTimeline } from "@dcloudio/uni-app";
import { entryAppShare, entryTimelineShare } from "@/utils/entryShare.js";
import { ref, computed, getCurrentInstance } from "vue";
import { onPageScroll, onLoad } from "@dcloudio/uni-app";
import { usePageTracking } from "@/utils/usePageTracking.js";
import mpHtml from "uni-app-mp-html/components/mp-html/mp-html.vue";
import { getservice } from "@/api/activity.js";
import {
  BUSINESS_SYSTEM_DETAIL,
  BUSINESS_SYSTEM_SERVICE_ID,
} from "@/config/businessSystemDetail.js";

const instance = getCurrentInstance();

// 导航栏尺寸自适应状态栏与胶囊
const statusBarHeight = ref(44);
const navContentHeight = ref(44);
const headerHeight = computed(() => statusBarHeight.value + navContentHeight.value);
const showHeaderBg = ref(true);

const initHeaderMetrics = () => {
  try {
    const windowInfo =
      typeof uni.getWindowInfo === "function"
        ? uni.getWindowInfo()
        : uni.getSystemInfoSync();
    const sbh = Number(windowInfo?.statusBarHeight) || 44;
    statusBarHeight.value = sbh;
    if (typeof uni.getMenuButtonBoundingClientRect === "function") {
      const menuBtn = uni.getMenuButtonBoundingClientRect();
      if (menuBtn && menuBtn.height) {
        const gap = Math.max(4, menuBtn.top - sbh);
        navContentHeight.value = Math.round(menuBtn.height + gap * 2);
      }
    }
  } catch (e) {
    // 沿用默认值
  }
};
initHeaderMetrics();

// 定义响应式数据
const serviceDescription = ref("");
const richText = ref("");
const serviceName = ref("");
const currentServiceId = ref("");
const logoSrc = ref("");
const enterinto = ref(1);

// 业务管理系统 Tab 状态
const activeTabKey = ref("core");
const pageScrollTop = ref(0);
const isTabsStuck = ref(false);

const isBusinessSystem = computed(
  () => String(currentServiceId.value) === BUSINESS_SYSTEM_SERVICE_ID
);

const activeTab = computed(
  () =>
    BUSINESS_SYSTEM_DETAIL.tabs.find((item) => item.key === activeTabKey.value) ||
    BUSINESS_SYSTEM_DETAIL.tabs[0]
);
const activeTabSegments = computed(() => activeTab.value?.segments || []);
const activeTabLabel = computed(() => activeTab.value?.label || "");

const handleTabChange = (key) => {
  if (key === activeTabKey.value) return;
  activeTabKey.value = key;
  const query = uni.createSelectorQuery().in(instance?.proxy);
  query
    .select("#biz-tabs-anchor")
    .boundingClientRect((rect) => {
      if (!rect) return;
      if (rect.top < headerHeight.value) {
        const targetTop = Math.max(
          0,
          Math.round(pageScrollTop.value + rect.top - headerHeight.value)
        );
        uni.pageScrollTo({
          scrollTop: targetTop,
          duration: 200,
        });
      }
    })
    .exec();
};

onPageScroll((e) => {
  pageScrollTop.value = e.scrollTop || 0;
  if (!isBusinessSystem.value) return;
  const query = uni.createSelectorQuery().in(instance?.proxy);
  query
    .select("#biz-tabs-anchor")
    .boundingClientRect((rect) => {
      if (rect) {
        isTabsStuck.value = rect.top <= headerHeight.value + 1;
      }
    })
    .exec();
});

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

onShareAppMessage(entryAppShare(() => {
  return {
    title: serviceName.value || BUSINESS_SYSTEM_DETAIL.title,
    path: `/pages/customer/index?serviceId=${currentServiceId.value}`,
  };
}));

onShareTimeline(entryTimelineShare(() => {
  return {
    title: serviceName.value || BUSINESS_SYSTEM_DETAIL.title,
    query: `serviceId=${currentServiceId.value}`,
  };
}));
// 支持图片预览
// const previewImage = (e) => {
//   uni.previewImage({
//     current: e.detail.src,
//     urls: e.detail.imgs,
//   });
// };
// 产品服务访问埋点：服务详情加载后开始，页面卸载时结束
const tracking = usePageTracking(
  () => ({ visitModule: "产品服务", visitContent: serviceName.value }),
  { lifecycle: "unload" }
);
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

  // 获取页面参数；未传 serviceId 时默认展示业务管理系统
  const serviceId =
    options && options.serviceId
      ? String(options.serviceId)
      : BUSINESS_SYSTEM_SERVICE_ID;
  currentServiceId.value = serviceId;

  if (serviceId === BUSINESS_SYSTEM_SERVICE_ID) {
    serviceName.value = BUSINESS_SYSTEM_DETAIL.title;
    tracking.start();
    return;
  }

  getservice({ newsId: serviceId }).then((res) => {
    if (res && res.data) {
      serviceName.value = res.data.serviceName;
      processContent(res.data.serviceDescription);
      tracking.start();
    }
  });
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
.customer-page {
  min-height: 100vh;
  background-color: #ffffff;
}
.business-system {
  width: 750rpx;
  background-color: #ffffff;
}
.biz-segment-list {
  width: 750rpx;
  font-size: 0;
  line-height: 0;
}
.biz-segment-image {
  display: block;
  width: 750rpx;
}
.biz-tabs-anchor {
  width: 100%;
  height: 1px;
}
.biz-tabs-sticky {
  position: sticky;
  z-index: 900;
  background-color: #ffffff;
  transition: box-shadow 0.2s ease;
}
.biz-tabs-sticky--stuck {
  box-shadow: 0 6rpx 18rpx rgba(12, 46, 146, 0.08);
}
.biz-tabs {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32rpx;
  padding: 28rpx 44rpx 34rpx;
  background-color: #ffffff;
}
.biz-tab-item {
  position: relative;
  flex: 1;
  height: 92rpx;
  border-radius: 999rpx;
  background-color: #f0f0f0;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s ease, color 0.2s ease;
}
.biz-tab-item--active {
  background: linear-gradient(180deg, #0c2e92 0%, #2b4dae 52%, #4a6dc1 100%);
  color: #ffffff;
}
.biz-tab-item--active::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -14rpx;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 16rpx solid transparent;
  border-right: 16rpx solid transparent;
  border-top: 15rpx solid #4a6dc1;
}
.biz-tab-label {
  font-size: 36rpx;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 2rpx;
}
.biz-tab-item:not(.biz-tab-item--active) .biz-tab-label {
  font-weight: 500;
}
.content-img {
  width: 750rpx;
}
.content-img image {
  width: 100%;
}
.bottom-spacer {
  height: calc(176rpx + env(safe-area-inset-bottom));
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
  box-sizing: border-box;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 999;
  transition: background-color 0.3s ease;
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10rpx);
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.08);
}

.header-with-bg {
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10rpx);
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.08);
}

.title-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}
.headLogo {
  border-radius: 100rpx;
  width: 62rpx;
  height: 62rpx;
  position: absolute;
  left: 16rpx;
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
  font-size: 32rpx;
  font-weight: bold;
  color: #313131;
  margin: 0 auto;
}
.btns {
  background: #fff;
  width: 100%;
  padding: 20rpx 0 calc(28rpx + env(safe-area-inset-bottom)) 0;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 998;
  box-shadow: 0 -4rpx 16rpx rgba(0, 0, 0, 0.06);
}
.btn-row {
  display: flex;
  align-items: center;
  gap: 24rpx;
  width: 90vw;
  margin: 0 auto;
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
