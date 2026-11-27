<template>
  <view v-if="detail" class="service-detail">
    <view v-for="section in detail.sections" :id="section.id" :key="section.id" class="service-detail__section">
      <image
        class="service-detail__image"
        :src="`/pages/serviceDetails/static/${service}-${section.id}.webp`"
        :style="{ height: `${section.height * 750 / 1080}rpx` }"
        :lazy-load="section.lazy !== false"
        :aria-label="section.label"
        mode="scaleToFill"
      />

      <view v-if="service === 'acquisition' && section.id === 'intro'" class="service-detail__actions service-detail__actions--intro">
        <button class="service-detail__button" open-type="contact">预约获客诊断</button>
        <button class="service-detail__button service-detail__button--secondary" @tap="scrollToDelivery">看我们怎么做</button>
      </view>

      <button
        v-if="service === 'acquisition' && section.id === 'price'"
        class="service-detail__example"
        aria-label="查看年收入差额示例"
        @tap="showRevenueExample"
      >查看年收入差额示例</button>
    </view>

    <view class="service-detail__actions service-detail__actions--footer" :class="`service-detail__actions--${service}`">
      <template v-if="service === 'conversion'">
        <button class="service-detail__button" @tap="openSystem">了解系统</button>
        <button class="service-detail__button" open-type="contact">咨询价格</button>
      </template>
      <button v-else-if="service === 'acquisition'" class="service-detail__button" @tap="openAcquisition">看每一段怎么交付</button>
      <button v-else class="service-detail__button" open-type="contact">预约直播评估</button>
    </view>
    <ShareFloatBtn />
  </view>
  <view v-else class="service-detail__empty">
    <text>服务详情暂不可用</text>
    <button class="service-detail__button" @tap="goHome">返回首页</button>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue';
import { onLoad, onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import ShareFloatBtn from '@/components/ShareFloatBtn/ShareFloatBtn.vue';
import { HOME_PAGE } from '@/config/auth.js';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const details = {
  conversion: {
    title: '工具转化',
    sections: [
      { id: 'intro', height: 1740, label: '宝妈小叮当系统介绍', lazy: false },
      { id: 'need', height: 1556, label: '月子中心为什么需要系统' },
      { id: 'benefits', height: 1254, label: '系统带给门店的四项支持' },
      { id: 'flow', height: 1480, label: '转化全流程' },
      { id: 'shop', height: 1118, label: '门店系统' },
      { id: 'sales', height: 1982, label: 'AI 智能销售' },
      { id: 'invitation', height: 1758, label: '获客工具与电子请帖' },
      { id: 'crm', height: 1457, label: 'CRM 管理系统' },
      { id: 'summary', height: 740, label: '门店经营能力' },
    ],
  },
  acquisition: {
    title: '线上获客',
    sections: [
      { id: 'intro', height: 838, label: '同城获客及参考数据', lazy: false },
      { id: 'value', height: 1430, label: '线上获客的五重价值' },
      { id: 'price', height: 1189, label: '折扣对门店收入的影响' },
      { id: 'team', height: 1096, label: '获客服务人员分工' },
      { id: 'delivery', height: 1448, label: '线上获客服务流程' },
    ],
  },
  live: {
    title: '直播锁单',
    sections: [
      { id: 'why', height: 1630, label: '为什么要做直播锁单', lazy: false },
      { id: 'service', height: 2920, label: '直播全流程托管服务' },
      { id: 'cases-a', height: 975, label: '商家直播案例' },
      { id: 'cases-b', height: 1135, label: '更多商家直播案例' },
    ],
  },
};

const service = ref('');
const detail = computed(() => details[service.value]);

onLoad((options) => {
  const key = options?.service;
  if (!Object.prototype.hasOwnProperty.call(details, key)) return;
  service.value = key;
  uni.setNavigationBarTitle({ title: detail.value.title });
});

function goHome() {
  uni.switchTab({ url: HOME_PAGE });
}

function openSystem() {
  uni.switchTab({ url: '/pages/system/index' });
}

function openAcquisition() {
  uni.switchTab({ url: '/pages/winthecustomer/index' });
}

function scrollToDelivery() {
  uni.pageScrollTo({ selector: '#delivery', duration: 300 });
}

function showRevenueExample() {
  uni.showModal({
    title: '年收入差额示例',
    content: '以原价 3 万元的房型为例，按八折成交，每间差额为 6,000 元。若每月有 5 间以此折扣成交，全年收入差额为 36 万元。',
    showCancel: false,
    confirmText: '知道了',
  });
}

usePageTracking(() => detail.value && { visitModule: '首页', visitContent: `${detail.value.title}详情` });

onShareAppMessage(entryAppShare(() => ({
  title: detail.value?.title || '天天拓客',
  path: detail.value ? `/pages/serviceDetails/index?service=${service.value}` : HOME_PAGE,
})));

onShareTimeline(entryTimelineShare(() => ({
  title: detail.value?.title || '天天拓客',
  query: detail.value ? `service=${service.value}` : '',
})));
</script>

<style scoped>
.service-detail {
  background: #fff;
}

.service-detail__section {
  position: relative;
}

.service-detail__image {
  display: block;
  width: 100%;
}

.service-detail__actions {
  display: flex;
  justify-content: center;
  gap: 24rpx;
  box-sizing: border-box;
}

.service-detail__actions--intro {
  height: 130rpx;
  padding: 8rpx 66rpx 40rpx;
}

.service-detail__actions--footer {
  padding: 30rpx 60rpx 48rpx;
  padding-bottom: calc(48rpx + env(safe-area-inset-bottom));
}

.service-detail__actions--conversion {
  gap: 36rpx;
  padding-top: 12rpx;
}

.service-detail__button {
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  min-height: 76rpx;
  margin: 0;
  padding: 0 32rpx;
  border-radius: 999rpx;
  background: #2564f4;
  color: #fff;
  font-size: 32rpx;
  line-height: 1.1;
}

.service-detail__actions--intro .service-detail__button,
.service-detail__actions--conversion .service-detail__button {
  flex: 1;
}

.service-detail__actions--intro .service-detail__button {
  padding: 0 12rpx;
  font-weight: 600;
}

.service-detail__actions--live .service-detail__button,
.service-detail__actions--acquisition .service-detail__button {
  width: 408rpx;
}

.service-detail__actions--live {
  padding-top: 0;
}

.service-detail__button--secondary {
  border: 1rpx solid #5f626a;
  background: #fff;
  color: #171719;
}

.service-detail__button::after,
.service-detail__example::after {
  border: 0;
}

.service-detail__example {
  position: absolute;
  top: 79%;
  left: 19%;
  width: 62%;
  height: 12%;
  margin: 0;
  padding: 0;
  border-radius: 999rpx;
  background: transparent;
  color: transparent;
  line-height: 1;
}

.service-detail__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 28rpx;
  padding: 116rpx 44rpx;
}
</style>
