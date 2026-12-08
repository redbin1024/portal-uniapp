<template>
  <view class="live-page">
    <view class="live-cases">
      <view class="live-cases__heading">商家案例</view>
      <view class="live-cases__grid">
        <view v-for="item in cases" :key="item.name" class="live-case">
          <image class="live-case__background" src="/static/live/case-city.jpg" mode="scaleToFill" aria-hidden="true" />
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
      <view class="live-overview__description">
        <view>月子智慧的直播板块，是一个从公域流量中精准捕捞</view>
        <view>在直播间内高效锁单、最终导向线下到店成交的闭环</view>
        <view>转化系统。</view>
      </view>
      <view class="live-overview__flow">
        <image src="/static/live/studio.jpg" mode="widthFix" lazy-load aria-label="直播间布置示例" />
        <view class="live-pipeline">
          <template v-for="(step, index) in pipeline" :key="step">
            <text v-if="index" class="live-pipeline__arrow" aria-hidden="true">↓</text>
            <text class="live-pipeline__step">{{ step }}</text>
          </template>
        </view>
      </view>
      <view class="live-overview__benefit">
        <text class="live-overview__benefit-title">我们的直播优势：</text>
        <view>核心在于<text class="live-emphasis">获客能力</text>，从公域平台触达有需求的当地孕妈，再利用直播间锁定客户，跟进下单和线下到店。</view>
      </view>
    </view>

    <view class="live-team">
      <view class="live-heading">专属直播团队</view>
      <view class="live-team__grid">
        <view v-for="person in team" :key="person.title" class="live-role">
          <view class="live-role__name">
            <image class="live-role__icon" :src="`/static/live/team-${person.icon}.png`" mode="aspectFit" aria-hidden="true" />
            <text>{{ person.title }}</text>
          </view>
          <view class="live-role__description">
            <view v-for="line in person.lines" :key="line">{{ line }}</view>
          </view>
        </view>
      </view>
    </view>

    <view class="live-services">
      <view class="live-heading live-heading--underline">全流程托管</view>
      <view class="live-services__subtitle">
        <view>从账号搭建到流量订单</view>
        <view>我们提供<text class="live-emphasis">全流程、一站式托管服务</text></view>
      </view>
      <image
        class="live-services__art"
        src="/static/live/service-cards.jpg"
        mode="scaleToFill"
        lazy-load
        aria-label="账号基建包括直播账号搭建、门店认领和团购品相设计；硬件软件包括直播设备支持、场景设计和话术设计；流量变现包括投流策略制定和直播排期规划"
      />
    </view>

    <view class="live-modes">
      <view class="live-heading live-modes__heading">两种直播模式</view>
      <view class="live-modes__subtitle">覆盖日常+爆发</view>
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
        <image class="live-order__icon" :src="`/static/live/order-${item.icon}.jpg`" mode="aspectFit" aria-hidden="true" />
        <view>
          <view class="live-order__title">{{ item.title }}</view>
          <view class="live-order__description">{{ item.description }}</view>
        </view>
      </view>
    </view>

    <view class="live-transaction">
      <view class="live-heading">直播-核销 交易闭环</view>
      <image
        class="live-transaction__steps"
        src="/static/live/transaction-steps.jpg"
        mode="scaleToFill"
        lazy-load
        aria-label="上架团购套餐、用户直播间下单、到店扫码核销、实现交易闭环"
      />
      <image class="live-transaction__examples" src="/static/live/broadcast-examples.jpg" mode="scaleToFill" lazy-load aria-label="两场直播示例" />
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
import { serviceDetailPath } from '@/config/serviceDetails.js';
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
  { title: '投手', icon: 'traffic', lines: ['负责直播间的付费流量投放'] },
  { title: '运营', icon: 'operation', lines: ['策划整场直播流程，设计互动环节'] },
  { title: '中控', icon: 'control', lines: ['操作直播设备，实时上链接、发福', '袋、置顶评论、配合主播促单。'] },
  { title: '主播', icon: 'host', lines: ['出镜讲解产品、展示服务、回答提', '问、营造氛围、引导下单。'] },
];
const modes = [
  { title: '平播（日常直播）', description: '培养用户“看直播选月子中心”的习惯，持续引流' },
  { title: '专场活动直播', description: '大型活动节点配专属团队下店直播。' },
];
const orderSupport = [
  { title: '自有直播运营团队', icon: 'team', description: '由自有团队负责每场直播的筹备、执行和复盘。' },
  { title: '流量可控', icon: 'flow', description: '根据数据反馈（停留、互动、下单），实时调整投放策略。' },
];

function openDetails() {
  uni.navigateTo({ url: serviceDetailPath('live') });
}

usePageTracking(() => ({ visitModule: '直播', visitContent: '直播锁单' }));
onShareAppMessage(entryAppShare(() => ({ title: '天天拓客 · 直播锁单', path: '/pages/live/index' })));
onShareTimeline(entryTimelineShare(() => ({ title: '天天拓客 · 直播锁单' })));
</script>

<style scoped>
.live-page { min-height: 100vh; background: #fff; color: #171922; }
.live-cases { padding: 44rpx 28rpx 0; }
.live-cases__heading { margin: 0 0 37rpx 14rpx; font-size: 43rpx; font-weight: 700; }
.live-cases__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15rpx; }
.live-case { position: relative; height: 317rpx; overflow: hidden; border-radius: 18rpx; background: #384e86; color: #fff; }
.live-case__background { position: absolute; inset: 0; width: 100%; height: 100%; }
.live-case__name { position: absolute; top: 32rpx; left: 31rpx; right: 18rpx; font-size: 34rpx; line-height: 1.25; font-weight: 600; }
.live-case__counts { position: absolute; left: 31rpx; bottom: 49rpx; font-size: 34rpx; line-height: 49rpx; font-weight: 600; }
.live-case__count { margin-right: 2rpx; font-size: 48rpx; font-weight: 800; }
.live-heading { font-size: 50rpx; line-height: 1.22; font-weight: 750; text-align: center; }
.live-accent { color: #4a6df1; }
.live-emphasis { font-weight: 700; }

.live-overview { padding: 115rpx 43rpx 59rpx; }
.live-overview__description { margin-top: 36rpx; color: #3a4352; font-size: 29rpx; line-height: 1.55; }
.live-overview__flow { display: flex; align-items: center; justify-content: space-between; gap: 50rpx; margin-top: 58rpx; }
.live-overview__flow image { display: block; width: 48%; }
.live-pipeline { display: flex; align-items: center; flex-direction: column; flex: 1; }
.live-pipeline__step { width: 100%; max-width: 230rpx; border-radius: 50rpx; background: #526ef4; color: #fff; text-align: center; font-size: 31rpx; line-height: 59rpx; font-weight: 650; }
.live-pipeline__arrow { color: #27324b; font-size: 32rpx; line-height: 28rpx; }
.live-overview__benefit { margin-top: 43rpx; padding: 25rpx 22rpx; border-radius: 13rpx; background: #f5f5fe; font-size: 29rpx; line-height: 1.56; }
.live-overview__benefit-title { display: block; margin-bottom: 14rpx; color: #b22232; font-size: 34rpx; font-weight: 700; }

.live-team { margin: 0 28rpx; padding: 64rpx 0 61rpx; border-top: 1rpx solid #d7d9de; }
.live-team__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20rpx 17rpx; margin-top: 61rpx; }
.live-role { min-height: 166rpx; padding: 14rpx 18rpx; background: #f5f5fd; }
.live-role__name { display: flex; align-items: center; gap: 12rpx; font-size: 33rpx; font-weight: 750; }
.live-role__icon { display: block; flex-shrink: 0; width: 66rpx; height: 66rpx; border-radius: 12rpx; }
.live-role__description { margin-top: 11rpx; color: #4b5261; font-size: 24rpx; line-height: 1.45; }

.live-services { position: relative; padding: 53rpx 25rpx 48rpx; background: linear-gradient(135deg, #f1f6ff, #e8eafe); }
.live-heading--underline::after { content: ''; display: block; width: 75rpx; height: 4rpx; margin: 18rpx auto 0; background: #21212d; }
.live-services__subtitle { margin-top: 26rpx; color: #3d4656; font-size: 31rpx; line-height: 1.45; text-align: center; }
.live-services__art { display: block; width: 100%; height: 411rpx; margin: 45rpx auto 0; }

.live-modes { padding: 54rpx 35rpx 57rpx; }
.live-modes__heading { font-weight: 400; }
.live-modes__subtitle { margin: 9rpx 0 43rpx; text-align: center; font-size: 46rpx; font-weight: 750; }
.live-mode { display: flex; align-items: center; gap: 15rpx; margin-bottom: 19rpx; padding: 8rpx 18rpx 8rpx 0; border: 1rpx solid #8ab9f2; border-radius: 58rpx; background: #f7fbff; }
.live-mode__number { flex-shrink: 0; width: 80rpx; border-radius: 50%; background: linear-gradient(135deg, #8ce2ff, #1777d7); color: #fff; text-align: center; line-height: 80rpx; font-size: 41rpx; }
.live-mode:last-child .live-mode__number { background: linear-gradient(135deg, #a7c9ff, #6b50e1); }
.live-mode__title, .live-order__title { font-size: 32rpx; font-weight: 700; }
.live-mode__description, .live-order__description { color: #4d5669; font-size: 25rpx; line-height: 1.45; }

.live-orders { padding: 53rpx 34rpx; background: #eef1fe; }
.live-orders .live-heading { margin-bottom: 28rpx; }
.live-order { display: flex; align-items: center; gap: 19rpx; margin-top: 17rpx; padding: 17rpx 23rpx; border-radius: 17rpx; background: #fff; }
.live-order__icon { display: block; flex-shrink: 0; width: 105rpx; height: 100rpx; }
.live-transaction { padding: 50rpx 44rpx 48rpx; background: linear-gradient(#fff 48%, #f7f4ff); }
.live-transaction__steps { display: block; width: 647rpx; max-width: 100%; height: 505rpx; margin: 49rpx auto 59rpx; }
.live-transaction__examples { display: block; width: 652rpx; max-width: 100%; height: 655rpx; margin: 0 auto; }
.live-actions { display: flex; gap: 18rpx; margin-top: 39rpx; }
.live-actions button { flex: 1; margin: 0; padding: 0 10rpx; border-radius: 45rpx; font-size: 32rpx; line-height: 82rpx; }
.live-actions button::after { border: 0; }
.live-actions__contact { background: #1753d5; color: #fff; }
.live-actions__detail { border: 1rpx solid #adc8ff; background: #fff; color: #174bbc; }
</style>
