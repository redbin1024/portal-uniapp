<template>
  <ServiceDetailContent v-if="!redirectPath" :service="service" />
  <view v-else class="service-detail-redirect">正在打开服务详情…</view>
</template>

<script setup>
import { computed, ref } from 'vue';
import { onLoad, onShow, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import ServiceDetailContent from '@/components/ServiceDetailContent/ServiceDetailContent.vue';
import { serviceDetailPath } from '@/config/serviceDetails.js';
import { isEntryLoginRequired } from '@/utils/entryAuth.js';
import { entryAppShare, entryTimelineShare, withEntryAppShare } from '@/utils/entryShare.js';
import { isLoggedIn } from '@/utils/token.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const service = ref('conversion');
const redirectPath = computed(() => service.value === 'conversion' ? '' : serviceDetailPath(service.value));
let redirecting = false;

onLoad((options) => {
  service.value = options?.service || 'conversion';
});

onShow(() => {
  if (!redirectPath.value || redirecting || (isEntryLoginRequired() && !isLoggedIn())) return;
  redirecting = true;
  uni.redirectTo({
    url: withEntryAppShare({ path: redirectPath.value }).path,
    complete: () => { redirecting = false; },
  });
});

usePageTracking(() => service.value === 'conversion' && { visitModule: '首页', visitContent: '工具转化详情' });
onShareAppMessage(entryAppShare(() => ({ title: '工具转化', path: serviceDetailPath('conversion') })));
onShareTimeline(entryTimelineShare(() => ({ title: '工具转化', query: '' })));
</script>

<style scoped>
.service-detail-redirect { padding: 110rpx 44rpx; color: #626d80; text-align: center; }
</style>
