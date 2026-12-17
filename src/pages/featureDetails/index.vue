<template>
  <view v-if="showStoreTabs" class="store-tabs" role="tablist">
    <view class="store-tabs__art" aria-hidden="true">
      <image
        class="store-tabs__states"
        :class="{ 'store-tabs__states--other': featureKey === 'storeOther' }"
        :src="STORE_TAB_ART"
        mode="scaleToFill"
        @load="tabArtReady = true"
      />
    </view>
    <view
      v-for="key in storeTabs"
      :key="key"
      :id="`store-tab-${key}`"
      class="store-tab"
      :class="{ 'store-tab--active': featureKey === key, 'store-tab--plain': !tabArtReady }"
      role="tab"
      :aria-selected="featureKey === key"
      @tap="switchStoreTab(key)"
    >{{ FEATURE_DETAILS[key].title }}</view>
  </view>
  <FeatureImageDetail :feature-key="featureKey" />
</template>

<script setup>
import { computed, ref } from 'vue';
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import FeatureImageDetail from '@/components/FeatureImageDetail/FeatureImageDetail.vue';
import { FEATURE_DETAILS, STORE_TAB_ART, featureDetailPath } from '@/config/featureDetails.js';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const featureKey = ref('onlineStore');
const detail = computed(() => FEATURE_DETAILS[featureKey.value]);
const storeTabs = ['onlineStore', 'storeOther'];
const tabArtReady = ref(false);
const showStoreTabs = computed(() => storeTabs.includes(featureKey.value));

function switchStoreTab(key) {
  if (featureKey.value === key) return;
  featureKey.value = key;
  uni.pageScrollTo({ scrollTop: 0, duration: 0 });
}

onLoad((options) => {
  const key = options?.feature;
  if (key && Object.prototype.hasOwnProperty.call(FEATURE_DETAILS, key)) {
    featureKey.value = key;
  }
  if (detail.value?.title) {
    uni.setNavigationBarTitle({ title: showStoreTabs.value ? FEATURE_DETAILS.onlineStore.title : detail.value.title });
  }
});

usePageTracking(() => detail.value && { visitModule: '系统', visitContent: `${detail.value.title}详情` });
onShareAppMessage(entryAppShare(() => ({
  title: detail.value?.title || '功能详情',
  path: featureDetailPath(featureKey.value),
})));
onShareTimeline(entryTimelineShare(() => ({
  title: detail.value?.title || '功能详情',
  query: `feature=${featureKey.value}`,
})));
</script>

<style scoped>
.store-tabs {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  padding: 20rpx 30rpx 8rpx;
  background: #fff;
}
/* 两个选中状态在同一张图中，切换时无需等待另一张图加载。 */
.store-tabs__art {
  position: absolute;
  top: 20rpx;
  left: 0;
  width: 750rpx;
  height: 156rpx;
  overflow: hidden;
  pointer-events: none;
}
.store-tabs__states {
  display: block;
  width: 100%;
  height: 200%;
}
.store-tabs__states--other {
  transform: translateY(-50%);
}
.store-tab {
  position: relative;
  flex: 1;
  box-sizing: border-box;
  height: 156rpx;
  padding: 22rpx 0 0 38rpx;
  color: #544b60;
  font-size: 41rpx;
  line-height: 58rpx;
}
.store-tab--active {
  color: #fff;
  font-weight: 700;
}
.store-tab--plain.store-tab--active {
  color: #1256bd;
}
</style>
