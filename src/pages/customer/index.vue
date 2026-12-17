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
      <view class="biz-sections" role="tablist" :style="{ top: `${headerHeight}px` }">
        <view
          v-for="section in sections"
          :id="`biz-section-${section.key}`"
          :key="section.key"
          class="biz-section"
          :class="{ 'biz-section--active': section.key === activeSection }"
          role="tab"
          :aria-selected="section.key === activeSection"
          @tap="changeSection(section.key)"
        >
          {{ section.label }}
        </view>
      </view>

      <view v-if="!showCare" class="biz-segment-list">
        <image
          v-for="(segment, index) in BUSINESS_SYSTEM_DETAIL.heroSegments"
          :key="segment.url"
          class="biz-segment-image"
          :src="segment.url"
          :style="{ height: `${(segment.height * 750) / BUSINESS_SYSTEM_DETAIL.width}rpx` }"
          :aria-label="`业务管理系统介绍第${index + 1}部分`"
          mode="scaleToFill"
          @tap="previewSegment(segment.url, BUSINESS_SYSTEM_DETAIL.heroSegments)"
        />
      </view>

      <view v-if="!showCare" class="biz-tabs">
        <view class="biz-tabs-heading">
          <text>应用详情</text>
          <text class="biz-tabs-hint">⇄ 轻点卡片切换下方介绍</text>
        </view>
        <view class="biz-tab-list" role="tablist">
          <view
            v-for="(tab, index) in BUSINESS_SYSTEM_DETAIL.tabs"
            :id="`biz-tab-${tab.key}`"
            :key="tab.key"
            class="biz-tab"
            :class="[`biz-tab--${tab.key}`, { 'biz-tab--active': activeTabKey === tab.key }]"
            hover-class="biz-tab--pressed"
            :hover-stay-time="100"
            role="tab"
            :aria-selected="activeTabKey === tab.key"
            :aria-label="tab.label"
            @tap="handleTabChange(tab.key)"
          >
            <view v-if="activeTabKey === tab.key" class="biz-tab-frame" aria-hidden="true" />
            <view class="biz-tab-heading">
              <text class="biz-tab-number">{{ index + 1 }}</text>
              <text class="biz-tab-label">{{ tab.label }}</text>
            </view>
            <image class="biz-tab-icon" :src="tab.icon" mode="aspectFit" aria-hidden="true" />
            <view v-if="activeTabKey === tab.key" class="biz-tab-action" aria-hidden="true">
              当前展示
            </view>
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
          :lazy-load="index > 0"
          :aria-label="`${activeTabLabel}第${index + 1}部分`"
          mode="scaleToFill"
          @tap="previewSegment(segment.url, activeTabSegments)"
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

    <template v-if="!isBusinessSystem">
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
    </template>
  </view>
  <BackHome />
  <ShareFloatBtn />
</template>

<script setup>
import { onShareAppMessage, onShareTimeline } from "@dcloudio/uni-app";
import { entryAppShare, entryTimelineShare } from "@/utils/entryShare.js";
import { ref, computed } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import { usePageTracking } from "@/utils/usePageTracking.js";
import mpHtml from "uni-app-mp-html/components/mp-html/mp-html.vue";
import { getservice } from "@/api/activity.js";
import {
  BUSINESS_SYSTEM_DETAIL,
  BUSINESS_SYSTEM_SERVICE_ID,
} from "@/config/businessSystemDetail.js";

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

// 切回业务管理系统时保留用户上次选择的应用卡片。
const sections = [
  { key: "business", label: BUSINESS_SYSTEM_DETAIL.title },
  { key: "care", label: "护理/产康管理" },
];
const activeSection = ref("business");
const showCare = computed(() => activeSection.value === "care");
const changeSection = (key) => {
  if (key === activeSection.value) return;
  activeSection.value = key;
  uni.pageScrollTo({ scrollTop: 0, duration: 0 });
};

const activeTabKey = ref(BUSINESS_SYSTEM_DETAIL.tabs[0].key);

const isBusinessSystem = computed(
  () => String(currentServiceId.value) === BUSINESS_SYSTEM_SERVICE_ID
);

const activeTab = computed(
  () =>
    BUSINESS_SYSTEM_DETAIL.tabs.find((item) => item.key === activeTabKey.value) ||
    BUSINESS_SYSTEM_DETAIL.tabs[0]
);
const activeTabSegments = computed(() =>
  showCare.value ? BUSINESS_SYSTEM_DETAIL.careSegments : activeTab.value.segments
);
const activeTabLabel = computed(() =>
  showCare.value ? sections[1].label : activeTab.value.label
);

const handleTabChange = (key) => {
  if (key === activeTabKey.value) return;
  activeTabKey.value = key;
};

const previewSegment = (current, segments) => {
  uni.previewImage({ current, urls: segments.map((segment) => segment.url) });
};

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
  padding-bottom: env(safe-area-inset-bottom);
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
.biz-sections {
  position: sticky;
  z-index: 10;
  display: flex;
  gap: 64rpx;
  padding: 0 64rpx;
  background: #fff;
}
.biz-section {
  position: relative;
  padding: 32rpx 0 38rpx;
  font-size: 33rpx;
  line-height: 46rpx;
  color: #686868;
}
.biz-section--active {
  color: #080808;
  font-weight: 700;
}
.biz-section::after {
  content: "";
  position: absolute;
  bottom: 18rpx;
  left: 26%;
  width: 48%;
  height: 6rpx;
  border-radius: 3rpx;
  background: #0966ff;
  transform: scaleX(0);
  transition: transform 200ms ease;
}
.biz-section--active::after {
  transform: scaleX(1);
}
.biz-tabs {
  position: relative;
  margin-top: -50rpx;
  padding: 48rpx 44rpx 64rpx;
  border-radius: 50rpx 50rpx 0 0;
  background: linear-gradient(#092269, #4d69b5);
  box-shadow: 0 -4rpx 0 rgba(255, 255, 255, 0.6), 0 12rpx 36rpx rgba(45, 84, 150, 0.1);
}
.biz-tabs-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 44rpx;
  color: #fff;
  font-size: 36rpx;
  font-weight: 700;
  line-height: 48rpx;
}
.biz-tabs-hint {
  color: #e3ebff;
  font-size: 24rpx;
  font-weight: normal;
}
.biz-tab-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 44rpx 24rpx;
}
.biz-tab {
  position: relative;
  box-sizing: border-box;
  height: 198rpx;
  border: 2rpx solid #e4efff;
  border-radius: 18rpx;
  background: linear-gradient(#0b83fd 18%, #0087ff 34%, #2998ff 80%);
  color: #fff;
  transition: transform 160ms ease;
}
.biz-tab-heading {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  padding: 10rpx 8rpx 0 10rpx;
}
.biz-tab-number {
  flex: none;
  width: 46rpx;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 72rpx;
  line-height: 70rpx;
  text-align: center;
}
.biz-tab-label {
  padding-top: 14rpx;
  white-space: pre-line;
  font-size: 30rpx;
  line-height: 43rpx;
  font-weight: 500;
}
.biz-tab-icon {
  position: absolute;
  right: 16rpx;
  bottom: 14rpx;
  width: 136rpx;
  height: 96rpx;
  opacity: 0.88;
  transition: opacity 220ms ease;
}
.biz-tab--sales .biz-tab-icon {
  height: 78rpx;
}
.biz-tab-action {
  position: absolute;
  bottom: 20rpx;
  left: 24rpx;
  font-size: 24rpx;
  line-height: 34rpx;
}
.biz-tab--active {
  color: #111;
  border-color: #fff;
  background: #fff;
}
/* 只缩放白色底框和箭头，文字、插图与点击区域保持原尺寸。 */
.biz-tab-frame {
  position: absolute;
  top: -2rpx;
  right: -2rpx;
  bottom: -2rpx;
  left: -2rpx;
  border-radius: inherit;
  background: #fff;
  pointer-events: none;
  box-shadow: 0 0 30rpx rgba(209, 237, 255, 0.55);
  animation: biz-card-breathe 1.8s ease-in-out infinite;
}
.biz-tab-frame::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -14rpx;
  width: 28rpx;
  height: 28rpx;
  background: #fff;
  border-radius: 0 0 4rpx 0;
  transform: translateX(-50%) rotate(45deg);
}
.biz-tab--active .biz-tab-label {
  font-weight: 700;
}
.biz-tab--active .biz-tab-icon {
  opacity: 1;
}
.biz-tab--pressed {
  transform: scale(0.96);
}
.biz-tab--pressed .biz-tab-frame {
  animation: none;
}
.biz-segment-list--content .biz-segment-image:first-child {
  animation: biz-detail-in 260ms ease-out;
}
@keyframes biz-card-breathe {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 16rpx rgba(200, 228, 255, 0.36), 0 12rpx 25rpx rgba(4, 15, 52, 0.28);
  }
  50% {
    transform: scale(1.08, 1.1);
    box-shadow: 0 0 38rpx 5rpx rgba(235, 245, 255, 0.82), 0 12rpx 25rpx rgba(4, 15, 52, 0.28);
  }
}
@keyframes biz-detail-in {
  from { opacity: 0; transform: translateY(12rpx); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .biz-tab-frame, .biz-segment-list--content .biz-segment-image:first-child {
    animation: none;
  }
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
  z-index: 90;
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
