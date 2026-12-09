<template>
  <view v-if="detail" class="feature-detail">
    <view class="feature-detail__canvas">
      <image
        v-for="(segment, index) in detail.segments"
        :key="segment.url"
        class="feature-detail__image"
        :src="segment.url"
        :style="{ height: `${segment.height * 750 / detail.width}rpx` }"
        :lazy-load="index > 0"
        :aria-label="`${detail.title}介绍第${index + 1}部分`"
        mode="scaleToFill"
      />
      <button
        v-if="detail.ctaType === 'contact'"
        class="feature-detail__cta"
        :style="ctaStyle"
        open-type="contact"
        aria-label="了解更多"
      >了解更多</button>
      <button
        v-else-if="detail.ctaType === 'miniapp'"
        class="feature-detail__cta"
        :style="ctaStyle"
        aria-label="体验系统"
        @tap="handleExperience"
      >体验系统</button>
    </view>
    <ShareFloatBtn />
  </view>
  <view v-else class="feature-detail__empty">
    <text>功能详情暂不可用</text>
    <button class="feature-detail__back" @tap="goSystem">返回系统页</button>
  </view>
</template>

<script setup>
import { computed } from 'vue';
import ShareFloatBtn from '@/components/ShareFloatBtn/ShareFloatBtn.vue';
import { FEATURE_DETAILS, FEATURE_MINI_APPS } from '@/config/featureDetails.js';

const props = defineProps({
  featureKey: {
    type: String,
    required: true,
  },
});

const detail = computed(() => (
  Object.prototype.hasOwnProperty.call(FEATURE_DETAILS, props.featureKey)
    ? FEATURE_DETAILS[props.featureKey]
    : null
));

const ctaStyle = computed(() => {
  const cta = detail.value?.cta;
  if (!cta) return {};
  return {
    left: `${cta.left}rpx`,
    width: `${cta.width}rpx`,
    bottom: `${cta.bottom}rpx`,
    height: `${cta.height}rpx`,
  };
});

function handleExperience() {
  const target = FEATURE_MINI_APPS[detail.value?.miniApp];
  if (!target?.appId) return;
  uni.navigateToMiniProgram({
    appId: target.appId,
    path: target.path || '',
    fail: (err) => {
      uni.showToast({ title: '打开失败，请稍后重试', icon: 'none' });
      console.error('navigateToMiniProgram fail', err);
    },
  });
}

function goSystem() {
  uni.switchTab({ url: '/pages/system/index' });
}
</script>

<style scoped>
.feature-detail {
  min-height: 100vh;
  background: #ffffff;
  padding-bottom: env(safe-area-inset-bottom);
}

.feature-detail__canvas {
  position: relative;
  width: 100%;
}

.feature-detail__image {
  display: block;
  width: 100%;
}

.feature-detail__cta {
  position: absolute;
  margin: 0;
  padding: 0;
  border-radius: 999rpx;
  background: transparent;
  color: transparent;
  line-height: 1;
}

.feature-detail__cta::after,
.feature-detail__back::after {
  border: 0;
}

.feature-detail__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28rpx;
  padding: 120rpx 44rpx;
  color: #626d80;
}

.feature-detail__back {
  min-height: 76rpx;
  padding: 0 40rpx;
  border-radius: 999rpx;
  background: #2564f4;
  color: #ffffff;
  font-size: 32rpx;
  line-height: 76rpx;
}
</style>
