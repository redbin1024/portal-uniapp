<template>
  <FeatureImageDetail :feature-key="featureKey" />
</template>

<script setup>
import { computed, ref } from 'vue';
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import FeatureImageDetail from '@/components/FeatureImageDetail/FeatureImageDetail.vue';
import { FEATURE_DETAILS, featureDetailPath } from '@/config/featureDetails.js';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const featureKey = ref('onlineStore');
const detail = computed(() => FEATURE_DETAILS[featureKey.value]);

onLoad((options) => {
  const key = options?.feature;
  if (key && Object.prototype.hasOwnProperty.call(FEATURE_DETAILS, key)) {
    featureKey.value = key;
  }
  if (detail.value?.title) {
    uni.setNavigationBarTitle({ title: detail.value.title });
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
