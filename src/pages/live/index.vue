<template>
  <view class="live-page">
    <view class="live-cases">
      <view class="live-cases__heading">商家案例</view>
      <view class="live-cases__grid">
        <view v-for="item in cases" :key="item.name" class="live-case">
          <image class="live-case__background" src="/static/live/case-city.webp" mode="aspectFill" />
          <view class="live-case__name">{{ item.name }}</view>
          <view class="live-case__counts">
            <view><text class="live-case__count">{{ item.orders }}</text>单</view>
            <view>月子房<text class="live-case__count">{{ item.rooms }}</text>单</view>
          </view>
        </view>
      </view>
    </view>

    <view class="live-overview">
      <view class="live-heading">帮助商家<br />线上<text class="live-accent">锁定客户订单</text></view>
      <view class="live-overview__description">通过公域平台触达本地客户，在直播间介绍服务和团购套餐，帮助客户从线上下单走到线下到店。</view>
      <view class="live-overview__flow">
        <image src="/static/live/studio.webp" mode="widthFix" lazy-load aria-label="直播间布置示例" />
        <view class="live-pipeline">
          <template v-for="(step, index) in pipeline" :key="step">
            <text v-if="index" class="live-pipeline__arrow" aria-hidden="true">↓</text>
            <text class="live-pipeline__step">{{ step }}</text>
          </template>
        </view>
      </view>
      <view class="live-overview__benefit">
        <text>我们的直播服务</text>
        <view>结合本地内容运营、直播转化和到店承接，帮助门店跟进客户从了解服务到下单的过程。</view>
      </view>
    </view>

    <view class="live-team">
      <view class="live-heading">专属直播团队</view>
      <view class="live-team__grid">
        <view v-for="person in team" :key="person.title" class="live-role">
          <view class="live-role__name"><text aria-hidden="true">{{ person.symbol }}</text>{{ person.title }}</view>
          <view class="live-role__description">{{ person.description }}</view>
        </view>
      </view>
    </view>

    <view class="live-services">
      <view class="live-heading live-heading--underline">全流程托管</view>
      <view class="live-services__subtitle">从账号搭建到直播成交<br />提供全流程托管服务</view>
      <image class="live-services__art" src="/static/live/service-icons.webp" mode="widthFix" lazy-load />
      <view class="live-services__grid">
        <view v-for="(segment, index) in services" :key="segment.title" class="live-service" :class="`live-service--${index + 1}`">
          <view class="live-service__title">{{ segment.title }}</view>
          <text v-for="point in segment.points" :key="point" class="live-service__point">{{ point }}</text>
        </view>
      </view>
    </view>

    <view class="live-modes">
      <view class="live-heading">两种直播模式</view>
      <view class="live-modes__subtitle">覆盖日常运营和专场活动</view>
      <view v-for="(mode, index) in modes" :key="mode.title" class="live-mode">
        <text class="live-mode__number">{{ index + 1 }}</text>
        <view>
          <view class="live-mode__title">{{ mode.title }}</view>
          <view class="live-mode__description">{{ mode.description }}</view>
        </view>
      </view>
    </view>

    <view class="live-orders">
      <view class="live-heading">线上锁定订单</view>
      <view class="live-order" v-for="item in orderSupport" :key="item.title">
        <text class="live-order__icon" aria-hidden="true">{{ item.icon }}</text>
        <view>
          <view class="live-order__title">{{ item.title }}</view>
          <view class="live-order__description">{{ item.description }}</view>
        </view>
      </view>
    </view>

    <view class="live-transaction">
      <view class="live-heading">直播与到店核销流程</view>
      <view class="live-transaction__steps">
        <view v-for="(step, index) in transactionSteps" :key="step" class="live-transaction__step" :class="`live-transaction__step--${index + 1}`">{{ step }}</view>
      </view>
      <image class="live-transaction__examples" src="/static/live/broadcast-examples.webp" mode="widthFix" lazy-load aria-label="两场直播示例" />
      <view class="live-actions">
        <button class="live-actions__detail" @tap="openDetails">查看服务详情</button>
        <button class="live-actions__contact" open-type="contact">咨询直播服务</button>
      </view>
    </view>
    <ShareFloatBtn />
  </view>
</template>

<script setup>
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import ShareFloatBtn from '@/components/ShareFloatBtn/ShareFloatBtn.vue';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const cases = [
  { name: '宁夏月子中心', orders: 123, rooms: 89 },
  { name: '德州月子中心', orders: 123, rooms: 78 },
  { name: '石家庄月子中心', orders: 123, rooms: 56 },
  { name: '安徽月子中心', orders: 123, rooms: 72 },
  { name: '湖北月子中心', orders: 79, rooms: 50 },
  { name: '广东高州月子中心', orders: 155, rooms: 90 },
];
const pipeline = ['线上种草', '下单', '到店'];
const team = [
  { title: '投手', symbol: '↗', description: '负责直播间的付费流量投放。' },
  { title: '运营', symbol: '◇', description: '策划直播流程，设计互动环节。' },
  { title: '中控', symbol: '▣', description: '操作设备、上下链接、发放福利和维护评论。' },
  { title: '主播', symbol: '◉', description: '出镜讲解服务、回答问题并引导下单。' },
];
const services = [
  { title: '账号基建', points: ['直播账号搭建', '门店认领', '团购品项设计'] },
  { title: '硬件软件', points: ['直播设备支持', '场景设计', '话术设计'] },
  { title: '流量变现', points: ['投流策略制定', '直播排期规划'] },
];
const modes = [
  { title: '平播（日常直播）', description: '定期展示门店服务，持续触达本地客户。' },
  { title: '专场活动直播', description: '在活动期安排团队到店直播。' },
];
const orderSupport = [
  { title: '自有直播运营团队', icon: '人', description: '由直播团队负责筹备、执行与复盘。' },
  { title: '根据数据调整投放', icon: '析', description: '查看停留、互动和下单数据，调整投放策略。' },
];
const transactionSteps = ['上架团购套餐', '用户直播间下单', '到店扫码核销', '完成交易'];

function openDetails() {
  uni.navigateTo({ url: '/pages/serviceDetails/index?service=live' });
}

usePageTracking(() => ({ visitModule: '直播', visitContent: '直播锁单' }));
onShareAppMessage(entryAppShare(() => ({ title: '天天拓客 · 直播锁单', path: '/pages/live/index' })));
onShareTimeline(entryTimelineShare(() => ({ title: '天天拓客 · 直播锁单' })));
</script>

<style scoped>
.live-page { min-height: 100vh; background: #fff; color: #171922; }
.live-cases { padding: 48rpx 28rpx 0; }
.live-cases__heading { margin: 0 0 28rpx 10rpx; font-size: 35rpx; font-weight: 750; }
.live-cases__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17rpx; }
.live-case { position: relative; min-height: 305rpx; overflow: hidden; border-radius: 18rpx; background: #384e86; color: #fff; }
.live-case__background { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .88; }
.live-case__name { position: absolute; top: 35rpx; left: 24rpx; right: 18rpx; font-size: 24rpx; font-weight: 650; }
.live-case__counts { position: absolute; left: 24rpx; bottom: 40rpx; font-size: 22rpx; line-height: 1.26; font-weight: 600; }
.live-case__count { margin-right: 2rpx; font-size: 35rpx; font-weight: 800; }
.live-heading { font-size: 42rpx; line-height: 1.33; font-weight: 800; text-align: center; }
.live-accent { color: #4a6df1; }

.live-overview { padding: 59rpx 49rpx 39rpx; }
.live-overview__description { margin-top: 36rpx; color: #3a4352; font-size: 27rpx; line-height: 1.55; }
.live-overview__flow { display: flex; align-items: center; justify-content: space-between; gap: 36rpx; margin-top: 48rpx; }
.live-overview__flow image { display: block; width: 49%; }
.live-pipeline { display: flex; align-items: center; flex-direction: column; flex: 1; }
.live-pipeline__step { width: 100%; max-width: 230rpx; border-radius: 50rpx; background: #526ef4; color: #fff; text-align: center; font-size: 31rpx; line-height: 59rpx; font-weight: 650; }
.live-pipeline__arrow { color: #27324b; font-size: 32rpx; line-height: 28rpx; }
.live-overview__benefit { margin-top: 43rpx; padding: 25rpx 22rpx; border-radius: 13rpx; background: #f5f5fe; font-size: 26rpx; line-height: 1.56; }
.live-overview__benefit text { display: block; margin-bottom: 7rpx; color: #b22232; font-size: 28rpx; font-weight: 700; }

.live-team { margin: 0 30rpx; padding: 55rpx 0 43rpx; border-top: 1rpx solid #d7d9de; }
.live-team__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16rpx; margin-top: 37rpx; }
.live-role { min-height: 163rpx; padding: 15rpx 18rpx; background: #f5f5fd; }
.live-role__name { display: flex; align-items: center; gap: 12rpx; font-size: 29rpx; font-weight: 750; }
.live-role__name text, .live-order__icon { display: block; flex-shrink: 0; width: 61rpx; border-radius: 11rpx; background: #515cf2; color: #fff; text-align: center; line-height: 61rpx; }
.live-role__description { margin-top: 13rpx; color: #4b5261; font-size: 21rpx; line-height: 1.5; }

.live-services { position: relative; padding: 53rpx 25rpx 48rpx; background: linear-gradient(135deg, #f1f6ff, #e8eafe); }
.live-heading--underline::after { content: ''; display: block; width: 75rpx; height: 4rpx; margin: 18rpx auto 0; background: #21212d; }
.live-services__subtitle { margin-top: 26rpx; color: #3d4656; font-size: 27rpx; line-height: 1.45; text-align: center; }
.live-services__art { display: block; width: 100%; margin: 25rpx auto -2rpx; }
.live-services__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12rpx; }
.live-service { min-height: 250rpx; padding: 24rpx 12rpx 15rpx; border-radius: 18rpx; text-align: center; }
.live-service--1 { background: linear-gradient(#d9d8f7, #9896e6); }
.live-service--2 { background: linear-gradient(#d9e8fb, #5a95ef); }
.live-service--3 { background: linear-gradient(#dcf2fb, #66c9ef); }
.live-service__title { margin-bottom: 14rpx; font-size: 27rpx; font-weight: 750; }
.live-service__point { display: block; margin-bottom: 9rpx; padding: 7rpx 0; border-radius: 6rpx; background: #fff; color: #303c55; font-size: 21rpx; }

.live-modes { padding: 54rpx 35rpx 57rpx; }
.live-modes__subtitle { margin: 14rpx 0 34rpx; text-align: center; font-size: 30rpx; font-weight: 700; }
.live-mode { display: flex; align-items: center; gap: 13rpx; margin-bottom: 19rpx; padding: 0 15rpx 0 0; border: 1rpx solid #8ab9f2; border-radius: 58rpx; background: #f7fbff; }
.live-mode__number { flex-shrink: 0; width: 80rpx; border-radius: 50%; background: linear-gradient(135deg, #8ce2ff, #1777d7); color: #fff; text-align: center; line-height: 80rpx; font-size: 41rpx; }
.live-mode:last-child .live-mode__number { background: linear-gradient(135deg, #a7c9ff, #6b50e1); }
.live-mode__title, .live-order__title { font-size: 27rpx; font-weight: 700; }
.live-mode__description, .live-order__description { color: #4d5669; font-size: 21rpx; line-height: 1.4; }

.live-orders { padding: 53rpx 34rpx; background: #eef1fe; }
.live-orders .live-heading { margin-bottom: 28rpx; }
.live-order { display: flex; align-items: center; gap: 19rpx; margin-top: 17rpx; padding: 17rpx 23rpx; border-radius: 17rpx; background: #fff; }
.live-order__icon { background: linear-gradient(135deg, #a4d2ff, #567fea); font-size: 27rpx; }
.live-transaction { padding: 53rpx 44rpx 48rpx; background: linear-gradient(#fff 48%, #f7f4ff); }
.live-transaction__steps { margin: 44rpx 0; }
.live-transaction__step { box-sizing: border-box; width: 80%; margin-bottom: 16rpx; padding: 14rpx 10rpx; background: linear-gradient(90deg, #a2c5f8, #5085d9); color: #fff; text-align: center; font-size: 30rpx; font-weight: 650; }
.live-transaction__step--2 { margin-left: auto; background: linear-gradient(90deg, #a0e2f3, #4db4de); }
.live-transaction__step--3 { background: linear-gradient(90deg, #a1e4c6, #53c697); }
.live-transaction__step--4 { margin-left: auto; background: linear-gradient(90deg, #fadb9b, #ffb446); }
.live-transaction__examples { display: block; width: 100%; }
.live-actions { display: flex; gap: 18rpx; margin-top: 39rpx; }
.live-actions button { flex: 1; margin: 0; padding: 0 10rpx; border-radius: 45rpx; font-size: 28rpx; line-height: 76rpx; }
.live-actions button::after { border: 0; }
.live-actions__contact { background: #1753d5; color: #fff; }
.live-actions__detail { border: 1rpx solid #adc8ff; background: #fff; color: #174bbc; }
</style>
