<template>
  <!-- #ifdef MP-WEIXIN -->
  <page-meta :page-style="showManagementPopup ? 'overflow: hidden;' : ''" />
  <!-- #endif -->
  <view class="home">
    <view class="hero">
      <image class="hero__background" :src="`${assets}/hero.jpg`" mode="scaleToFill" aria-hidden="true" />
      <video
        v-if="homeVisible && !showManagementPopup && heroVideoSource"
        class="hero__video"
        :class="{ 'hero__video--playing': heroVideoPlaying }"
        :src="heroVideoSource"
        :controls="false"
        :show-center-play-btn="false"
        :show-fullscreen-btn="false"
        :show-loading="false"
        :enable-progress-gesture="false"
        :enable-play-gesture="false"
        :show-progress="false"
        autoplay
        muted
        loop
        object-fit="fill"
        aria-hidden="true"
        @timeupdate="heroVideoPlaying = true"
        @error="heroVideoSource = ''"
      />
      <image class="hero__logo" :src="`${assets}/brand-white.png`" mode="aspectFit" alt="天天拓客" />
      <view class="hero__heading">
        <view class="hero__name">天天拓客</view>
        <view class="hero__title">月子中心·全案运营服务商</view>
      </view>
      <view class="hero__tagline">流量-签单-到店</view>
    </view>

    <view class="coverage">
      <view class="stats">
        <view v-for="[number, label] in stats" :key="label" class="stats__item">
          <text class="stats__number">{{ number }}</text>
          <text class="stats__label">{{ label }}</text>
        </view>
      </view>
      <image class="coverage__map" :src="`${assets}/coverage.jpg`" mode="widthFix" alt="天天拓客全国业务分布图" />
      <view class="coverage__intro">
        天天拓客是一家集网络运营、母婴行业软件开发、互联网服务于一体的网络科技公司。5年专注母婴行业，为月子中心提供全案运营、长期陪跑服务，解决月子中心经营难题的实战派团队。
      </view>
    </view>

    <view class="mission">
      <image class="mission__photo" :src="`${assets}/office.jpg`" mode="aspectFill" lazy-load />
      <view class="mission__copy">
        <view class="mission__title">天天拓客的使命</view>
        <view>通过线上运营赋能行业，让老板有更多的时间精力专注于提升宝妈在会所的幸福感</view>
      </view>
    </view>

    <view v-if="showTestimonials" class="testimonials">
      <view class="section-title section-title--center">客户怎么说</view>
      <view
        v-if="caseColumns.length" class="marquee testimonials__scroll"
        @touchstart="caseScroll.onTouchStart" @touchmove="caseScroll.onTouchMove"
        @touchend="caseScroll.onTouchEnd" @touchcancel="caseScroll.onTouchEnd"
      >
        <view class="marquee__offset" :style="caseScroll.dragStyle.value">
          <view class="marquee__track" :class="{ 'marquee__track--running': caseScroll.copies.value > 1 }" :style="caseScroll.animationStyle.value">
            <view
              v-for="copy in caseScroll.copies.value" :key="copy" class="testimonials__group"
              :aria-hidden="copy > 1"
            >
              <view v-for="(column, index) in caseColumns" :key="index" class="testimonials__column">
                <view
                  v-for="card in column" :key="card.key" class="testimonial" hover-class="tap-fade"
                  role="button" :aria-label="`播放${card.title}`" @tap="playCase(card)"
                >
                  <image class="testimonial__cover" :src="card.cover || '/static/video-placeholder.png'" mode="aspectFill" />
                  <view v-if="!card.cover" class="testimonial__title">{{ card.title }}</view>
                  <view class="testimonial__play"><view class="testimonial__triangle" /></view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view v-else class="testimonials__empty">{{ casesLoading ? '正在加载客户案例…' : '查看更多客户案例' }}</view>
      <button class="testimonials__more" hover-class="tap-fade" @tap="viewMoreCases">
        <text>查看更多</text><text class="testimonials__arrow" aria-hidden="true">›</text>
      </button>
    </view>

    <view class="business">
      <view class="section-title">天天拓客的业务板块</view>
      <view class="business__parent">
        <image :src="`${assets}/brand-tttk.png`" mode="aspectFit" alt="天天拓客" lazy-load />
      </view>
      <view class="business__connector" />
      <view class="business__children">
        <view class="business__brand" role="button" aria-label="查看宝妈小叮当系统" hover-class="tap-fade" @tap="goToSystem">
          <image :src="`${assets}/brand-bmxdd.png`" mode="aspectFit" alt="宝妈小叮当" lazy-load />
          <view>天天拓客<text class="business__emphasis">自主研发的月子中心签单系统品牌</text>——宝妈小叮当</view>
        </view>
        <view class="business__brand" role="button" aria-label="查看月子智慧服务" hover-class="tap-fade" @tap="goToWisdom">
          <image :src="`${assets}/brand-yzzh.png`" mode="aspectFit" alt="月子智慧" lazy-load />
          <view>天天拓客旗下专注于月子中心全案增长的高端服务品牌——月子智慧</view>
        </view>
      </view>
    </view>

    <view class="journey">
      <view class="section-title">3大完整链路</view>
      <image class="journey__diagram" :src="`${assets}/journey.jpg`" mode="widthFix" alt="全案运营包括线上获客、工具转化及直播锁单" lazy-load />
      <view
        v-for="service in services" :key="service.id" class="service-card" :class="`service-card--${service.id}`"
        role="button" :aria-label="`了解${service.title}详情`" hover-class="tap-fade" @tap="openServiceDetails(service.id)"
      >
        <image class="service-card__background" :src="`${assets}/${service.id}.jpg`" mode="scaleToFill" lazy-load />
        <text class="service-card__number" aria-hidden="true">{{ service.number }}</text>
        <text class="service-card__english" aria-hidden="true">{{ service.english }}</text>
        <view class="service-card__copy">
          <view class="service-card__title">{{ service.title }}</view>
          <view class="service-card__points">
            <view v-for="point in service.points" :key="point">• {{ point }}</view>
          </view>
          <view class="service-card__link">了解详情<text aria-hidden="true">›</text></view>
        </view>
      </view>
    </view>

    <view class="partners">
      <view class="section-title section-title--center">合作伙伴</view>
      <view class="partners__grid">
        <image v-for="(logo, index) in partnerLogos" :key="`${index}-${logo}`" :src="logo" mode="aspectFit" lazy-load />
      </view>
    </view>

    <view class="about">
      <view class="section-title section-title--center">关于天天拓客</view>
      <view class="timeline">
        <image class="timeline__background" :src="`${assets}/city.jpg`" mode="aspectFill" lazy-load />
        <view
          class="marquee timeline__scroll" aria-label="品牌历程，可横向滑动"
          @touchstart="historyScroll.onTouchStart" @touchmove="historyScroll.onTouchMove"
          @touchend="historyScroll.onTouchEnd" @touchcancel="historyScroll.onTouchEnd"
        >
          <view class="marquee__offset" :style="historyScroll.dragStyle.value">
            <view class="marquee__track timeline__track" :class="{ 'marquee__track--running': historyScroll.copies.value > 1 }" :style="historyScroll.animationStyle.value">
              <view v-for="copy in historyScroll.copies.value" :key="copy" class="timeline__group" :aria-hidden="copy > 1">
                <view class="timeline__line" aria-hidden="true" />
                <view v-for="(milestone, index) in milestones" :key="milestone.title" class="timeline__item" :class="{ 'timeline__item--lower': index % 2 }">
                  <view class="timeline__point" />
                  <text class="timeline__year">{{ milestone.year }}</text>
                  <view class="timeline__story">
                    <image class="timeline__icon" :src="`${assets}/timeline/${milestone.icon}.png`" mode="aspectFit" aria-hidden="true" />
                    <view class="timeline__heading">
                      <text class="timeline__title">{{ milestone.title }}</text>
                      <image
                        v-if="milestone.brandIcon"
                        class="timeline__brand-icon"
                        :src="`${assets}/timeline/${milestone.brandIcon}.png`"
                        mode="aspectFit"
                        aria-label="宝妈小叮当"
                      />
                    </view>
                    <view class="timeline__description">{{ milestone.description }}</view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
      <view class="about__footer">
        <view class="about__footer-title">天天拓客致力于</view>
        <view>为母婴商家提供运营支持，让开月子中心</view>
        <view>重新变成一件专注而美好的事情</view>
      </view>
    </view>

    <CustomerServiceBtn />
    <ShareFloatBtn />
    <!-- #ifdef MP-WEIXIN -->
    <ManagementToolPopup v-if="showManagementPopup" id="campaign-popup" @close="closePopup" />
    <!-- #endif -->
  </view>
</template>

<script setup>
import { onShareAppMessage, onShareTimeline } from "@dcloudio/uni-app";
import { entryAppShare, entryTimelineShare } from "@/utils/entryShare.js";
import { computed, ref, watch } from 'vue';
import { onHide, onShow } from '@dcloudio/uni-app';
import CustomerServiceBtn from '@/components/CustomerServiceBtn/CustomerServiceBtn.vue';
import ShareFloatBtn from '@/components/ShareFloatBtn/ShareFloatBtn.vue';
import ManagementToolPopup from './components/ManagementToolPopup.vue';
import { useAutoScroll } from './composables/useAutoScroll.js';
import { useHomepageData } from './composables/useHomepageData.js';
import { useNavigation } from './composables/useNavigation.js';
import { serviceDetailPath } from '@/config/serviceDetails.js';
import { usePageTracking } from '@/utils/usePageTracking.js';
import { useCampaignPopup } from '@/utils/useCampaignPopup.js';

const assets = '/static/home-v3';
const stats = [['5', '年'], ['22', '个省'], ['468', '座城市'], ['500+', '合作会所']];
const { enterpriseList, caseDataList, casesLoading, initAllData } = useHomepageData();
const { goToSystem } = useNavigation();

function goToWisdom() {
  uni.navigateTo({ url: '/pages/wisdom/index' });
}

function openServiceDetails(service) {
  uni.navigateTo({ url: serviceDetailPath(service) });
}

const services = [
  {
    id: 'acquisition',
    number: '01',
    title: '线上获客',
    english: 'ONLINE CUSTOMER ACQUISITION',
    points: ['获客方案执行', '客资跟进', '专人对接'],
  },
  {
    id: 'conversion',
    number: '02',
    title: '工具转化',
    english: 'TOOL CONVERSION',
    points: ['标准化签单系统', '解决信任教育', '邀约到店'],
  },
  {
    id: 'live',
    number: '03',
    title: '直播锁单',
    english: 'LIVE STREAM ORDER LOCKING',
    points: ['专业投放'],
  },
];

const milestones = [
  {
    year: '2022',
    icon: 'seo',
    title: '月子中心行业 SEO搜索排名',
    description: '累计服务50+家月子中心，覆盖深圳、广州、成都等核心城市，实现从搜索关键词到精准客源的流量闭环。',
  },
  {
    year: '2023',
    icon: 'traffic',
    title: '月子中心行业 公域流量获取',
    description: '布局抖音、小红书、美团等公域流量平台，合作客户突破200+，其中80+家实现月均到店咨询量增长70%+。',
  },
  {
    year: '2023',
    icon: 'sales',
    title: '月子中心行业\n销售系统研发',
    brandIcon: 'baomaxiaodingdang',
    description: '系统上线后在50+家合作月子中心试点，销售跟进效率提升60%，高价值客户转化率提升35%。',
  },
  {
    year: '2025',
    icon: 'operations',
    title: '月子中心行业 全案运营',
    description: '从单点服务升级为月子中心全案运营，合作商家突破400+，覆盖一线、二三线城市及下沉市场。',
  },
  {
    year: '2026',
    icon: 'growth',
    title: '全案赋能 深度陪跑',
    description: '升级为全案运营和长期陪跑服务，全国累计合作商家500+，为不同地区的会所提供运营支持。',
  },
];

const referenceLogos = [
  '1-1', '1-2', '1-3', '2-1', '2-2', '3-1', '3-2',
  '4-1', '4-2', '4-3', '5-1', '5-2',
].map((key) => `${assets}/partner-${key}.jpg`);

const partnerLogos = computed(() => {
  const logos = enterpriseList.value.cooperationMerchants;
  const urls = Array.isArray(logos) ? logos.filter((logo) => typeof logo === 'string' && logo) : [];
  return urls.length ? urls.slice(0, 15) : referenceLogos;
});

const caseColumns = computed(() => {
  const cases = caseDataList.value.flatMap((item, index) => {
    const video = Array.isArray(item?.caseImages) ? item.caseImages[0] : item?.caseImages;
    if (typeof video !== 'string' || !video.trim()) return [];
    return [{
      key: item.caseId ?? index,
      title: item.caseTitle || '商家案例',
      cover: item.coverImage || '',
      video,
    }];
  });
  const middle = Math.ceil(cases.length / 2);
  return cases.slice(0, middle).map((card, index) => {
    const lowerCard = cases[index + middle];
    return lowerCard ? [card, lowerCard] : [card];
  });
});

function playCase(card) {
  if (!caseScroll.canTap()) return;
  const params = [
    'source=home',
    `url=${encodeURIComponent(card.video)}`,
    `visitContent=${encodeURIComponent(card.title)}`,
  ];
  if (card.cover) params.push(`coverImage=${encodeURIComponent(card.cover)}`);
  uni.navigateTo({ url: `/pages/videoplay/index?${params.join('&')}` });
}

function viewMoreCases() {
  uni.navigateTo({ url: '/pages/businesspartner/index' });
}

const homeVisible = ref(false);
const heroVideoSource = ref('');
const heroVideoPlaying = ref(false);
const { popupVisible: showManagementPopup, closePopup } = useCampaignPopup('/pages/index/index');
const showTestimonials = computed(() => enterpriseList.value.videoEnabled !== false && enterpriseList.value.videoEnabled !== 0);

function prepareHeroVideo() {
  const file = `${assets}/hero-spotlight.mp4`;
  // #ifdef MP-WEIXIN
  // Use a readable local file for the WeChat video player.
  const fileSystem = wx.getFileSystemManager();
  const localFile = `${wx.env.USER_DATA_PATH}/home-hero-spotlight-v2.mp4`;
  fileSystem.copyFile({
    srcPath: file,
    destPath: localFile,
    success: () => { heroVideoSource.value = localFile; },
  });
  // #endif
  // #ifndef MP-WEIXIN
  heroVideoSource.value = file;
  // #endif
}

watch(showManagementPopup, (visible) => {
  if (visible) heroVideoPlaying.value = false;
});

const caseScroll = useAutoScroll({
  selector: '.testimonials__scroll',
  group: '.testimonials__group',
  active: () => homeVisible.value && !showManagementPopup.value && showTestimonials.value && caseColumns.value.length,
  speed: 26,
});

const historyScroll = useAutoScroll({
  selector: '.timeline__scroll',
  group: '.timeline__group',
  active: () => homeVisible.value && !showManagementPopup.value,
  speed: 18,
});

let initialized = false;

onShow(() => {
  homeVisible.value = true;
  if (!initialized) {
    initialized = true;
    prepareHeroVideo();
    initAllData();
  }
});

onHide(() => {
  homeVisible.value = false;
  heroVideoPlaying.value = false;
});
usePageTracking(() => ({ visitModule: '首页', visitContent: '首页' }));

function shareDetails() {
  return {
    title: enterpriseList.value.enterpriseName || '天天拓客',
    imageUrl: enterpriseList.value.enterpriseLogo || '',
  };
}

onShareAppMessage(entryAppShare(() => ({ ...shareDetails(), path: '/pages/index/index' })));
onShareTimeline(entryTimelineShare(() => ({ ...shareDetails(), query: '' })));
</script>

<style scoped>
.home {
  background: #fff;
  color: #101010;
}

.hero {
  position: relative;
  height: 612rpx;
  overflow: hidden;
  background: #0c2a66;
  color: #fff;
  text-align: center;
}

.hero__background,
.hero__video,
.service-card__background,
.timeline__background {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hero__video { display: block; opacity: 0; pointer-events: none; }
.hero__video--playing { opacity: 1; }

.hero__logo {
  position: absolute;
  left: 51rpx;
  top: max(71rpx, calc(var(--status-bar-height, 0px) + 14rpx));
  width: 196rpx;
  height: 59rpx;
}

.hero__heading {
  position: absolute;
  top: 173rpx;
  left: 24rpx;
  right: 24rpx;
  text-shadow: 0 2rpx 12rpx rgba(5, 25, 72, .65);
}

.hero__name {
  font-size: 58rpx;
  line-height: 72rpx;
  font-weight: 600;
}

.hero__title {
  font-size: 56rpx;
  line-height: 75rpx;
  font-weight: 800;
  color: #c8edff;
}

.hero__tagline {
  position: absolute;
  left: 0;
  right: 0;
  top: 358rpx;
  line-height: 58rpx;
  font-size: 38rpx;
  font-weight: 700;
}

.coverage { padding: 0 37rpx; }

.stats {
  position: relative;
  margin-top: -66rpx;
  display: grid;
  grid-template-columns: 0.8fr 0.9fr 1.08fr 1.17fr;
  align-items: center;
  min-height: 127rpx;
  background: #fafafa;
  border-radius: 38rpx;
  box-shadow: 0 6rpx 22rpx rgba(54, 111, 192, 0.12);
}

.stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  border-left: 1rpx solid #ddd;
  line-height: 1;
}

.stats__item:first-child { border-left: 0; }
.stats__number { font-size: 48rpx; font-weight: 800; }
.stats__label { margin-top: 4rpx; font-size: 26rpx; color: #363636; }

.coverage__map {
  display: block;
  width: 637rpx;
  margin: 34rpx auto 0;
}

.coverage__intro {
  margin: 31rpx 15rpx 44rpx;
  color: #676767;
  text-align: center;
  font-size: 29rpx;
  line-height: 44rpx;
}

.mission {
  position: relative;
  display: flex;
  align-items: center;
  gap: 33rpx;
  padding: 0 61rpx 0 69rpx;
  margin-bottom: 56rpx;
  background: linear-gradient(to bottom, #fff 7%, #f2f4fc 7%, #f2f4fc 92%, #fff 92%);
}

.mission__photo { width: 250rpx; height: 257rpx; flex-shrink: 0; }
.mission__copy { color: #2e2e2e; font-size: 27rpx; line-height: 40rpx; }
.mission__title { margin-bottom: 8rpx; color: #101010; font-weight: 750; font-size: 31rpx; }

.section-title { font-weight: 750; font-size: 41rpx; line-height: 56rpx; }
.section-title--center { text-align: center; }

.testimonials { padding-bottom: 46rpx; }
.testimonials .section-title { border-top: 1rpx solid #d9d9d9; margin: 0 26rpx 43rpx; padding-top: 47rpx; font-size: 44rpx; }
.marquee { width: 100%; overflow: hidden; white-space: nowrap; touch-action: pan-y; }
.marquee__offset { display: inline-flex; height: 100%; vertical-align: top; }
.marquee__track { display: flex; height: 100%; }
.marquee__track--running { animation: home-marquee 1s linear infinite; will-change: transform; }

@keyframes home-marquee {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(var(--loop-distance), 0, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .marquee__track--running { animation: none; }
  .hero__video { display: none; }
}

.testimonials__scroll { box-sizing: border-box; padding-left: 20rpx; }
.testimonials__group { display: flex; gap: 14rpx; padding-right: 14rpx; flex-shrink: 0; }
.testimonials__column { display: flex; flex-direction: column; gap: 15rpx; }

.testimonial {
  position: relative;
  width: 219rpx;
  height: 333rpx;
  border-radius: 17rpx;
  overflow: hidden;
  background: #183970;
}

.testimonial__cover { width: 100%; height: 100%; display: block; }
.testimonial__title { position: absolute; left: 10rpx; right: 10rpx; bottom: 15rpx; color: #fff; font-size: 21rpx; white-space: normal; }

.testimonial__play {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  width: 58rpx;
  height: 58rpx;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(13, 18, 29, 0.65);
  border-radius: 50%;
}

.testimonial__triangle {
  border-top: 12rpx solid transparent;
  border-bottom: 12rpx solid transparent;
  border-left: 19rpx solid #fff;
  margin-left: 4rpx;
}

.testimonials__empty { margin: 0 34rpx; padding: 42rpx 10rpx; border-radius: 18rpx; background: #f5f8fc; color: #64768d; text-align: center; font-size: 23rpx; }

.testimonials__more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  width: 416rpx;
  height: 75rpx;
  margin: 52rpx auto 0;
  border-radius: 40rpx;
  color: #1056b9;
  background: #edf4fb;
  font-size: 29rpx;
}

.testimonials__more::after { border: none; }
.testimonials__arrow { width: 26rpx; height: 26rpx; border: 2rpx solid currentColor; border-radius: 50%; font-size: 24rpx; line-height: 22rpx; }

.business { padding: 55rpx 53rpx 57rpx; background: linear-gradient(140deg, #f5f8fd 4%, #e8eefb 53%, #cbd9fb 100%); }
.business__parent { display: flex; align-items: center; justify-content: center; width: 293rpx; height: 102rpx; margin: 50rpx auto 0; border-radius: 23rpx; background: #fff; }
.business__parent image { width: 169rpx; height: 50rpx; }

.business__connector {
  position: relative;
  width: 50%;
  height: 52rpx;
  margin: 0 auto;
}

.business__connector::before {
  content: '';
  position: absolute;
  height: 22rpx;
  width: 1rpx;
  background: #818b9a;
  left: 50%;
  top: 0;
}

.business__connector::after {
  content: '';
  position: absolute;
  inset: 22rpx 0 0;
  border: 1rpx solid #818b9a;
  border-bottom: 0;
}

.business__children { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 46rpx; }
.business__brand { box-sizing: border-box; min-height: 181rpx; padding: 19rpx 25rpx; border-radius: 22rpx; background: #fff; font-size: 26rpx; line-height: 35rpx; }
.business__brand image { display: block; width: 149rpx; height: 46rpx; margin: 0 auto 12rpx; }
.business__emphasis { font-weight: 750; }

.journey { padding: 63rpx 28rpx 0; }
.journey .section-title { margin-left: 24rpx; }
.journey__diagram { display: block; width: 540rpx; margin: 53rpx auto 49rpx; }

.service-card {
  position: relative;
  overflow: hidden;
  height: 338rpx;
  margin-bottom: 34rpx;
  border-radius: 33rpx;
  background: #f2f6fc;
  box-shadow: 0 5rpx 22rpx rgba(35, 63, 108, 0.1);
  color: #203f76;
}

.service-card--conversion { color: #793837; background: #ffecee; }
.service-card--live { background: #f8f3ef; }
.service-card:last-child { margin-bottom: 0; }

.service-card__number { position: absolute; top: 16rpx; left: 21rpx; color: rgba(37, 68, 126, 0.25); font-size: 92rpx; font-weight: 800; line-height: 1; }
.service-card--conversion .service-card__number { color: rgba(142, 67, 65, 0.29); }
.service-card--live .service-card__number { color: rgba(175, 120, 80, 0.34); }
.service-card__english { position: absolute; right: 30rpx; top: 24rpx; color: #555d69; font-size: 14rpx; font-weight: 700; }
.service-card__english::before { content: '——'; margin-right: 3rpx; }
.service-card__copy { position: absolute; top: 63rpx; left: 69rpx; }
.service-card__title { color: #15110f; font-size: 41rpx; line-height: 50rpx; font-weight: 800; }
.service-card__points { min-height: 108rpx; margin-top: 13rpx; font-size: 27rpx; font-weight: 500; line-height: 36rpx; }
.service-card__link { display: inline-flex; align-items: center; height: 48rpx; gap: 5rpx; padding: 0 12rpx; margin-top: 11rpx; border-radius: 6rpx; background: linear-gradient(100deg, #1a68eb, #0c2d71); color: #fff; font-size: 31rpx; }
.service-card__link text { font-size: 36rpx; font-weight: 400; line-height: 1; }

.partners { padding: 67rpx 28rpx 0; }
.partners__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6rpx; margin-top: 36rpx; }
.partners__grid image { display: block; width: 100%; height: 78rpx; background: #fbfbfb; }
.about { padding-top: 72rpx; }

.timeline { position: relative; height: 604rpx; margin-top: 26rpx; background: #123165; }
.timeline__scroll { position: relative; height: 100%; }
.timeline__track { color: #fff; }
.timeline__group {
  position: relative;
  display: flex;
  flex-shrink: 0;
  height: 100%;
  padding: 0 112rpx 0 78rpx;
}
.timeline__line {
  position: absolute;
  left: 26rpx;
  right: 112rpx;
  top: 302rpx;
  height: 2rpx;
  border-radius: 2rpx;
  background: rgba(255, 255, 255, 0.82);
}
.timeline__item { position: relative; width: 293rpx; height: 100%; flex-shrink: 0; }
.timeline__point { position: absolute; left: -6rpx; top: 297rpx; box-sizing: border-box; width: 12rpx; height: 12rpx; border: 2rpx solid #fff; background: #315489; transform: rotate(45deg); }
.timeline__year { position: absolute; left: -33rpx; top: 318rpx; width: 66rpx; text-align: center; font-size: 22rpx; line-height: 28rpx; }
.timeline__item--lower .timeline__year { top: 263rpx; }
.timeline__story {
  position: absolute;
  left: 0;
  bottom: 301rpx;
  width: 278rpx;
  padding: 0 0 32rpx 27rpx;
  box-sizing: border-box;
  white-space: normal;
}
.timeline__story::before {
  content: '';
  position: absolute;
  top: 19rpx;
  bottom: 0;
  left: 0;
  border-left: 1rpx solid rgba(255, 255, 255, 0.73);
}
.timeline__icon {
  position: absolute;
  top: -19rpx;
  left: -19rpx;
  width: 38rpx;
  height: 38rpx;
}
.timeline__item--lower .timeline__story { top: 305rpx; bottom: auto; padding: 34rpx 0 0 27rpx; }
.timeline__item--lower .timeline__story::before { top: 0; bottom: 19rpx; }
.timeline__item--lower .timeline__icon { top: auto; bottom: -19rpx; }
.timeline__heading { display: flex; align-items: center; gap: 8rpx; }
.timeline__title { font-size: 22rpx; line-height: 29rpx; font-weight: 700; white-space: pre-line; }
.timeline__brand-icon { flex: 0 0 38rpx; width: 38rpx; height: 38rpx; }
.timeline__description { padding: 9rpx; margin-top: 8rpx; border-radius: 10rpx; background: rgba(198, 219, 251, 0.29); font-size: 19rpx; line-height: 27rpx; }

.about__footer { padding: 46rpx 24rpx 44rpx; background: #f8f8f8; color: #535353; text-align: center; font-size: 26rpx; line-height: 36rpx; }
.about__footer-title { color: #3c3c3c; margin-bottom: 7rpx; font-size: 30rpx; font-weight: 750; }
.tap-fade { opacity: 0.76; }
</style>
