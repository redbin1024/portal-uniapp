<template>
  <ServiceDetailContent service="live" />
</template>

<script setup>
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import ServiceDetailContent from '@/components/ServiceDetailContent/ServiceDetailContent.vue';
import { serviceDetailPath } from '@/config/serviceDetails.js';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

usePageTracking(() => ({ visitModule: '首页', visitContent: '直播锁单详情' }));
onShareAppMessage(entryAppShare(() => ({ title: '直播锁单', path: serviceDetailPath('live') })));
onShareTimeline(entryTimelineShare(() => ({ title: '直播锁单' })));
</script>
