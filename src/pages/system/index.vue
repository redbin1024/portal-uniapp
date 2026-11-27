<template>
  <!-- #ifdef MP-WEIXIN -->
  <page-meta :page-style="popupVisible ? 'overflow: hidden;' : ''" />
  <!-- #endif -->
  <view class="system-page">
    <view class="system-hero">
      <image class="system-hero__logo" src="/static/home-v3/brand-bmxdd.png" mode="aspectFit" aria-label="宝妈小叮当" />
      <view class="system-hero__title">宝妈小叮当</view>
      <view class="system-hero__subtitle">天天拓客 · 月子中心业务系统品牌</view>
      <view class="system-hero__showcase">
        <image class="system-hero__phone" :src="asset('hero-phone')" mode="widthFix" />
        <view class="system-hero__benefits">
          <view v-for="benefit in benefits" :key="benefit.title" class="system-hero__benefit">
            <text>{{ benefit.title }}</text>
            <text>{{ benefit.description }}</text>
          </view>
          <button v-if="introVideo" class="system-hero__video" @tap="playIntro">▷ 播放系统介绍</button>
        </view>
      </view>
    </view>

    <view class="system-products">
      <view v-for="product in products" :key="product.id" class="system-product" role="button" :aria-label="`查看${product.title}`" @tap="openProduct(product.id)">
        <image :src="asset(`product-${product.image}`)" mode="widthFix" />
        <text class="system-product__name">{{ product.title }}</text>
        <text class="system-product__arrow" aria-hidden="true">›</text>
      </view>
    </view>

    <view class="system-apps">
      <view class="system-heading system-heading--lines">小叮当应用展示</view>
      <view class="system-apps__grid">
        <view v-for="app in apps" :key="app.image" class="system-app" :class="`system-app--${app.image}`" role="button" :aria-label="`查看${app.title}`" @tap="openApp(app)">
          <image :src="asset(`app-${app.image}`)" mode="scaleToFill" lazy-load />
          <text>{{ app.title }}</text>
        </view>
      </view>

      <view class="system-heading system-heading--lines system-features__heading">亮点小功能</view>
      <view class="system-features">
        <view v-for="(feature, index) in visibleFeatures" :key="feature.title" class="system-feature">
          <text class="system-feature__number">{{ index + 1 }}</text>
          <view class="system-feature__icon" aria-hidden="true">{{ feature.icon }}</view>
          <text class="system-feature__title">{{ feature.title }}</text>
          <button class="system-feature__button" :aria-label="`查看${feature.title}详情`" @tap="showFeature(feature)">详情</button>
        </view>
      </view>
      <button class="system-more system-more--features" :aria-expanded="expanded" @tap="expanded = !expanded">
        <text class="system-more__label">{{ expanded ? '收起' : '展开更多' }}</text>
        <view class="system-more__icon" :class="{ 'system-more__icon--up': expanded }" aria-hidden="true" />
      </button>
    </view>

    <view class="system-problems">
      <view class="system-heading">你的月子中心<br />是否需要解决这些问题</view>
      <view v-for="problem in problems" :key="problem.id" class="system-problem" role="button" :aria-label="`查看${problem.title}方案`" @tap="openProblem(problem.id)">
        <image :src="asset(`problem-${problem.image}`)" mode="widthFix" lazy-load />
        <text class="system-problem__arrow" aria-hidden="true">›</text>
        <view class="system-problem__copy">
          <text class="system-problem__title" :class="{ 'system-problem__title--orange': problem.orange }">{{ problem.title }}</text>
          <text class="system-problem__description">{{ problem.description }}</text>
        </view>
      </view>
      <button class="system-more" @tap="openProblems">
        <text class="system-more__label">展开更多</text>
        <view class="system-more__icon" aria-hidden="true" />
      </button>
    </view>

    <view class="system-cases">
      <view class="system-heading">TA们都在用</view>
      <view class="system-cases__grid">
        <view v-for="(name, index) in caseNames" :key="name" class="system-case" role="button" :aria-label="`查看${name}系统示例`" @tap="previewCase(index)">
          <text>{{ name }}</text>
          <image :src="caseImages[index]" mode="widthFix" lazy-load />
        </view>
      </view>
      <text class="system-cases__caption">部分商家展示</text>
      <button class="system-contact" open-type="contact">立即搭建你的专属门店系统</button>
    </view>
    <ShareFloatBtn />
  </view>
  <!-- #ifdef MP-WEIXIN -->
  <ManagementToolPopup v-if="popupVisible" variant="system" @close="closePopup" />
  <!-- #endif -->
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import { getEnterpriseList } from '@/api/activity.js';
import ManagementToolPopup from '@/pages/index/components/ManagementToolPopup.vue';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { useCampaignPopup } from '@/utils/useCampaignPopup.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const { popupVisible, closePopup } = useCampaignPopup('/pages/system/index');
const asset = (file) => `/static/system/system-${file}.${file === 'hero-phone' ? 'png' : 'jpg'}`;
const expanded = ref(false);
const introVideo = ref(null);

const benefits = [
  { title: '支持客户转化', description: '客户教育、跟进和谈单辅助' },
  { title: '拓展线上获客渠道', description: '请帖分享与客户推荐' },
  { title: '一站式经营管理', description: '统一查看客资、成交与房态' },
];
const products = [
  { id: 22, title: '门店系统', image: 'store' },
  { id: 19, title: 'AI销售', image: 'ai' },
  { id: 18, title: '获客工具', image: 'leads' },
  { id: 17, title: 'CRM管理系统', image: 'crm' },
];
const apps = [
  { title: '电子请帖', image: 'invitation', serviceId: 18 },
  { title: '服务笔记', image: 'notes', detail: '把日常服务记录整理成便于分享的笔记图片。' },
  { title: '宝妈站台', image: 'showcase', detail: '展示宝妈反馈和服务体验，方便潜在客户了解会所。' },
];
const features = [
  { title: 'AI销售建议', icon: 'AI', detail: '辅助销售整理沟通思路和后续跟进建议。' },
  { title: '客户浏览轨迹', icon: '◎', detail: '查看客户关注的页面和内容，辅助后续跟进。' },
  { title: 'AI智能销售', icon: 'AI', serviceId: 19 },
  { title: '服务笔记生成图片', icon: '记', detail: '将服务笔记整理为便于保存和分享的图片。' },
  { title: '会所服务', icon: '服', detail: '集中展示门店的护理、膳食和其他服务内容。' },
  { title: '会所动态', icon: '动', detail: '发布门店近况、活动和服务记录。' },
  { title: '投诉建议', icon: '议', detail: '收集客户问题和服务建议，方便门店安排跟进。' },
  { title: '服务团队展示', icon: '团', detail: '展示团队成员、岗位及服务分工。' },
  { title: '排房工具', icon: '房', serviceId: 16 },
  { title: '会所数据分析', icon: '析', detail: '查看门店运营相关数据，辅助日常经营决策。' },
];
const visibleFeatures = computed(() => expanded.value ? features : features.slice(0, 3));

const problems = [
  { id: 2, title: '签单低效', image: 'signing', description: '邀约不进店、加微不回复，如何建立客户信任？' },
  { id: 3, title: '降价打折', image: 'discount', orange: true, description: '客户总想要折扣，如何把服务价值讲清楚？' },
  { id: 4, title: '转化率低下', image: 'conversion', description: '销售说不清会所价值，如何展示服务亮点？' },
  { id: 5, title: '获客成本高', image: 'cost', orange: true, description: '客资成本较高，怎样拓展线上获客渠道？' },
];
const caseNames = [
  '艾呗丽月子中心', '瑷玥阁月子中心', '安贝之家月子中心', '东方爱堡月子中心', '花蔓溪谷月子中心',
  '宜宾槿玥荟月子中心', '享悦时光月子会所', '笃爱皇后月子中心', '天津悠月母婴国际会所', '越溪国际母婴月子会所',
];
const caseImages = caseNames.map((_, index) => asset(`case-${index + 1}`));

function openProduct(id) {
  uni.navigateTo({ url: `/pages/customer/index?serviceId=${id}` });
}

function showFeature(feature) {
  if (feature.serviceId) {
    openProduct(feature.serviceId);
    return;
  }
  uni.showModal({ title: feature.title, content: feature.detail, showCancel: false });
}

function openApp(app) {
  showFeature(app);
}

function openProblem(id) {
  uni.navigateTo({ url: `/pages/issueDetails/index?introId=${id}` });
}

function openProblems() {
  uni.navigateTo({ url: '/pages/issueList/index' });
}

function previewCase(index) {
  uni.previewImage({ urls: caseImages, current: caseImages[index], indicator: 'number' });
}

function playIntro() {
  const video = introVideo.value;
  if (!video) return;
  const query = `url=${encodeURIComponent(video.url)}&coverImage=${encodeURIComponent(video.cover)}&visitContent=${encodeURIComponent('系统介绍')}`;
  uni.navigateTo({ url: `/pages/videoplay/index?${query}` });
}

onMounted(async () => {
  try {
    const response = await getEnterpriseList({ pageSize: 10, pageNum: 1 });
    if (!Array.isArray(response?.rows)) return;
    for (const row of response.rows) {
      if (!row.videoEnabled || !Array.isArray(row.bannerVideos)) continue;
      const url = row.bannerVideos.map((item) => typeof item === 'string' ? item : item?.videoUrl || item?.url).find(Boolean);
      if (url) {
        introVideo.value = { url, cover: row.coverImage || '' };
        break;
      }
    }
  } catch {
    // 页面展示的静态素材可直接浏览。
  }
});

usePageTracking(() => ({ visitModule: '系统', visitContent: '系统' }));
onShareAppMessage(entryAppShare(() => ({ title: '宝妈小叮当 · 业务系统', path: '/pages/system/index' })));
onShareTimeline(entryTimelineShare(() => ({ title: '宝妈小叮当 · 业务系统', query: '' })));
</script>

<style scoped>
.system-page { min-height: 100vh; overflow: hidden; background: #fff; color: #161a24; }
.system-hero { position: relative; min-height: 636rpx; padding-top: 91rpx; box-sizing: border-box; background: linear-gradient(#dbe7ff, #fff 93%); text-align: center; }
.system-hero__logo { position: absolute; top: 26rpx; right: 37rpx; width: 140rpx; height: 42rpx; }
.system-hero__title { font-size: 51rpx; font-weight: 800; line-height: 1.2; }
.system-hero__subtitle { margin-top: 20rpx; font-size: 30rpx; color: #32394b; }
.system-hero__showcase { position: relative; height: 490rpx; margin-top: 22rpx; text-align: left; }
.system-hero__phone { display: block; width: 437rpx; }
.system-hero__benefits { position: absolute; left: 62.5%; right: 24rpx; top: 78rpx; }
.system-hero__benefit { display: flex; flex-direction: column; gap: 5rpx; padding-left: 16rpx; margin-bottom: 28rpx; border-left: 6rpx solid #3976ec; }
.system-hero__benefit text:first-child { color: #1d4d8c; font-size: 25rpx; font-weight: 750; }
.system-hero__benefit text:last-child { color: #424d60; font-size: 16rpx; line-height: 1.35; }
.system-hero__video { width: fit-content; margin: 0; padding: 0 13rpx; border-radius: 40rpx; color: #2355a9; background: #e7efff; font-size: 17rpx; line-height: 38rpx; }

.system-products { position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14rpx 20rpx; margin-top: -86rpx; padding: 0 30rpx 51rpx; }
.system-product { position: relative; overflow: hidden; border-radius: 20rpx; background: #e8f0ff; color: #fff; }
.system-product image { display: block; width: 100%; }
.system-product__name, .system-product__arrow { position: absolute; top: 22rpx; line-height: 36rpx; }
.system-product__name { left: 20rpx; font-size: 29rpx; font-weight: 650; }
.system-product__arrow { right: 24rpx; font-size: 43rpx; }
.system-heading { text-align: center; font-size: 35rpx; font-weight: 750; line-height: 1.45; }
.system-heading--lines { display: flex; align-items: center; justify-content: center; gap: 12rpx; }
.system-heading--lines::before, .system-heading--lines::after { content: ''; width: 59rpx; height: 4rpx; background: linear-gradient(90deg, transparent, #2d6ce7); }
.system-heading--lines::after { transform: scaleX(-1); }

.system-apps { padding: 49rpx 30rpx 37rpx; background: linear-gradient(#e0e9fc, #e3edff); }
.system-apps__grid { display: grid; grid-template-columns: 1.75fr 1fr; grid-template-rows: repeat(2, 165rpx); gap: 15rpx 18rpx; margin-top: 42rpx; }
.system-app { position: relative; overflow: hidden; border-radius: 18rpx; background: #f8fbff; box-shadow: 0 10rpx 20rpx rgba(31, 73, 147, .11); color: #fff; }
.system-app--invitation { grid-row: span 2; }
.system-app image { display: block; width: 100%; height: 100%; }
.system-app text { position: absolute; top: 10rpx; left: 0; right: 0; text-align: center; font-size: 27rpx; line-height: 1.3; }
.system-app--invitation text { top: 19rpx; font-size: 31rpx; }
.system-features__heading { margin: 68rpx 0 21rpx; }
.system-features { display: flex; flex-direction: column; gap: 16rpx; }
.system-feature { display: flex; align-items: center; gap: 13rpx; min-height: 93rpx; padding: 0 19rpx; border-radius: 16rpx; background: #fff; box-shadow: 0 7rpx 15rpx rgba(33, 75, 158, .07); }
.system-feature__number { min-width: 31rpx; text-align: center; font-weight: 750; font-size: 28rpx; }
.system-feature__icon { display: flex; align-items: center; justify-content: center; width: 55rpx; height: 55rpx; border: 4rpx solid #cfe3ff; border-radius: 50%; background: linear-gradient(135deg, #92c7ff, #4587ea); color: #fff; font-size: 23rpx; }
.system-feature__title { flex: 1; min-width: 0; font-size: 27rpx; font-weight: 600; }
.system-feature__button { min-width: 94rpx; margin: 0; padding: 0 12rpx; border-radius: 25rpx; background: #2462c9; color: #fff; font-size: 24rpx; line-height: 42rpx; }
.system-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  width: 418rpx;
  height: 72rpx;
  margin: 42rpx auto 0;
  padding: 0;
  border-radius: 55rpx;
  background: #edf4fb;
  color: #314569;
}
.system-more--features { width: 340rpx; background: #d5e3fb; }
.system-more__label {
  font-size: 26rpx;
  line-height: 32rpx;
}
.system-more__icon {
  display: flex;
  flex: 0 0 22rpx;
  align-items: center;
  justify-content: center;
  height: 22rpx;
}
.system-more__icon::before {
  content: '';
  box-sizing: border-box;
  width: 12rpx;
  height: 12rpx;
  border-right: 3rpx solid #285cb9;
  border-bottom: 3rpx solid #285cb9;
  transform: translateY(-3rpx) rotate(45deg);
}
.system-more__icon--up { transform: rotate(180deg); }

.system-problems { padding: 52rpx 32rpx 18rpx; }
.system-problems .system-heading { margin-bottom: 42rpx; }
.system-problem { position: relative; overflow: hidden; margin-bottom: 24rpx; border-radius: 29rpx; background: #e7effb; }
.system-problem image { display: block; width: 100%; }
.system-problem__arrow { position: absolute; top: 14rpx; right: 37rpx; color: #205cb4; font-size: 46rpx; line-height: 1; }
.system-problem__copy { position: absolute; top: 25%; left: 8%; width: 53%; }
.system-problem__title { display: inline-block; padding: 3rpx 13rpx; transform: skew(-4deg); background: linear-gradient(100deg, #2258a9, #082b62); color: #fff; font-size: 39rpx; font-weight: 750; }
.system-problem__title--orange { background: linear-gradient(100deg, #d5712e, #9d3717); }
.system-problem__description { display: block; width: 92%; margin-top: 21rpx; color: #313c50; font-size: 20rpx; line-height: 1.55; }

.system-cases { padding: 60rpx 28rpx 46rpx; }
.system-cases__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18rpx; margin-top: 39rpx; }
.system-case { padding: 21rpx 19rpx 12rpx; border-radius: 19rpx; background: #f6f9ff; box-shadow: 0 7rpx 18rpx #e4ecf7; }
.system-case:nth-child(4n + 1), .system-case:nth-child(4n) { background: #fff; }
.system-case text { display: block; margin-bottom: 12rpx; font-size: 24rpx; font-weight: 650; }
.system-case image { display: block; width: 100%; border-radius: 10rpx; }
.system-cases__caption { display: block; margin-top: 27rpx; color: #67748b; font-size: 23rpx; text-align: center; }
.system-contact { width: fit-content; max-width: 100%; margin: 19rpx auto 0; padding: 0 28rpx; border-radius: 55rpx; background: #174bbc; color: #fff; font-size: 29rpx; line-height: 80rpx; }
.system-page button::after { border: 0; }
</style>
