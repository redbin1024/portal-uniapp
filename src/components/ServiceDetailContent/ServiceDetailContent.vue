<template>
  <view v-if="detail" class="service-detail">
    <view v-for="section in detail.sections" :id="section.id" :key="section.id" class="service-detail__section">
      <image
        class="service-detail__image"
        :src="section.url"
        :style="{ height: `${section.height * 750 / 1080}rpx` }"
        :lazy-load="section.lazy !== false"
        :aria-label="section.label"
        mode="scaleToFill"
      />
      <button
        v-if="service === 'acquisition' && section.id === 'price'"
        class="service-detail__example"
        aria-label="查看年收入差额示例"
        @tap="showRevenueExample"
      >查看年收入差额示例</button>

      <view v-if="service === 'acquisition' && section.id === 'intro'" class="service-detail__actions service-detail__actions--intro">
        <button class="service-detail__button" open-type="contact">预约获客诊断</button>
        <button class="service-detail__button service-detail__button--secondary" @tap="scrollToDelivery">看我们怎么做</button>
      </view>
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
import { computed, getCurrentInstance } from 'vue';
import ShareFloatBtn from '@/components/ShareFloatBtn/ShareFloatBtn.vue';
import { HOME_PAGE } from '@/config/auth.js';

const details = {
  conversion: {
    title: '工具转化',
    sections: [
      { id: 'intro', height: 1740, label: '宝妈小叮当系统介绍', lazy: false, url: 'https://cdn.xiaodingdang1.com/2026/12/08/8bce10884b2c453794f2f1bc18fcb0c8.jpg' },
      { id: 'need', height: 1556, label: '月子中心为什么需要系统', url: 'https://cdn.xiaodingdang1.com/2026/12/08/0ba4de5194654b1a87f21dd49f6cd79d.jpg' },
      { id: 'benefits', height: 1254, label: '系统带给门店的四项支持', url: 'https://cdn.xiaodingdang1.com/2026/12/08/d077fb90b16f4057b218fb06972bedd8.jpg' },
      { id: 'flow', height: 1480, label: '转化全流程', url: 'https://cdn.xiaodingdang1.com/2026/12/08/93173ae64e094d968cbbe9b77a8b3e9a.jpg' },
      { id: 'shop', height: 1118, label: '门店系统', url: 'https://cdn.xiaodingdang1.com/2026/12/08/fbde098fab424ee8832ab13a6d281704.jpg' },
      { id: 'sales', height: 1982, label: 'AI 智能销售', url: 'https://cdn.xiaodingdang1.com/2026/12/08/11e7be972ecd4ea7bbf60eb776611a9e.jpg' },
      { id: 'invitation', height: 1758, label: '获客工具与电子请帖', url: 'https://cdn.xiaodingdang1.com/2026/12/08/07e61aeea0664c5fa8d0f54017a232ff.jpg' },
      { id: 'crm', height: 1457, label: 'CRM 管理系统', url: 'https://cdn.xiaodingdang1.com/2026/12/08/456750a440c64bdbb9119e92a32a52f6.jpg' },
      { id: 'summary', height: 740, label: '门店经营能力', url: 'https://cdn.xiaodingdang1.com/2026/12/08/2b2afeee1009456aa81a35f687dec775.jpg' },
    ],
  },
  acquisition: {
    title: '线上获客',
    sections: [
      { id: 'intro', height: 838, label: '同城获客及参考数据', lazy: false, url: 'https://cdn.xiaodingdang1.com/2026/12/08/21bffdc3be9c4221ad63ce9961bf8fcc.jpg' },
      { id: 'value', height: 1430, label: '线上获客的五重价值', url: 'https://cdn.xiaodingdang1.com/2026/12/08/b3951331cb2b4ce79cbe8e6b554b50ea.jpg' },
      { id: 'price', height: 1189, label: '折扣对门店收入的影响', url: 'https://cdn.xiaodingdang1.com/2026/12/08/887ee409ce234c61a494e366bb5e2d8f.jpg' },
      { id: 'team', height: 1096, label: '获客服务人员分工', url: 'https://cdn.xiaodingdang1.com/2026/12/08/b4d44db064fa40d297ce6dc727920c8e.jpg' },
      { id: 'delivery', height: 1448, label: '线上获客服务流程', url: 'https://cdn.xiaodingdang1.com/2026/12/08/7601f97b69c244099f7c5590e6d89e74.jpg' },
    ],
  },
  live: {
    title: '直播锁单',
    sections: [
      { id: 'why', height: 1630, label: '为什么要做直播锁单', lazy: false, url: 'https://cdn.xiaodingdang1.com/2026/12/08/c9216b71f8724f79ab5e99daa0ba28a7.jpg' },
      { id: 'service', height: 2920, label: '直播全流程托管服务', url: 'https://cdn.xiaodingdang1.com/2026/12/08/55df975cd5d64136801954b31fdc31c5.jpg' },
      { id: 'cases-a', height: 975, label: '商家直播案例', url: 'https://cdn.xiaodingdang1.com/2026/12/08/8fd94dbad064429fbedcad1a3483d9a5.jpg' },
      { id: 'cases-b', height: 1135, label: '更多商家直播案例', url: 'https://cdn.xiaodingdang1.com/2026/12/08/4c3da6c34c754db7840b6626b49f099d.jpg' },
    ],
  },
};

const props = defineProps({ service: { type: String, required: true } });
const instance = getCurrentInstance();
const detail = computed(() => Object.prototype.hasOwnProperty.call(details, props.service) ? details[props.service] : null);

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
  const query = uni.createSelectorQuery().in(instance.proxy);
  query.select('#delivery').boundingClientRect();
  query.selectViewport().scrollOffset();
  query.exec(([section, viewport]) => {
    if (section && viewport) {
      uni.pageScrollTo({ scrollTop: section.top + viewport.scrollTop, duration: 300 });
    }
  });
}

function showRevenueExample() {
  uni.showModal({
    title: '年收入差额示例',
    content: '以原价 3 万元的房型为例，按八折成交，每间差额为 6,000 元。若每月有 5 间以此折扣成交，全年收入差额为 36 万元。',
    showCancel: false,
    confirmText: '知道了',
  });
}

</script>

<style scoped>
.service-detail {
  background: #fff;
}

.service-detail__section { position: relative; }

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
  padding: 8rpx 52rpx 40rpx;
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
  font-size: 36rpx;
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
