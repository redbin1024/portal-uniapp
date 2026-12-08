<template>
  <ServiceDetailContent id="acquisition-detail-content" service="acquisition" />
</template>

<script setup>
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import ServiceDetailContent from '@/components/ServiceDetailContent/ServiceDetailContent.vue';
import { serviceDetailPath } from '@/config/serviceDetails.js';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

usePageTracking(() => ({ visitModule: '首页', visitContent: '线上获客详情' }));
onShareAppMessage(entryAppShare(() => ({ title: '线上获客', path: serviceDetailPath('acquisition') })));
onShareTimeline(entryTimelineShare(() => ({ title: '线上获客' })));
</script>
