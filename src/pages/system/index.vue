<template>
  <view class="system-page">
    <view class="system-hero">
      <image class="system-hero__logo" src="/static/home-v3/brand-bmxdd.png" mode="aspectFit" aria-label="宝妈小叮当" />
      <view class="system-hero__title">宝妈小叮当</view>
      <view class="system-hero__subtitle">天天拓客·月子中心业务系统品牌</view>
      <view class="system-hero__showcase">
        <image class="system-hero__phone" :src="asset('hero-phone')" mode="widthFix" />
        <view class="system-hero__benefits">
          <view v-for="benefit in benefits" :key="benefit.title" class="system-hero__benefit">
            <text class="system-hero__benefit-title">{{ benefit.title }}</text>
            <text class="system-hero__benefit-description">{{ benefit.description }}</text>
          </view>
          <button v-if="introVideo" class="system-hero__video" @tap="playIntro">▷ 播放系统介绍</button>
        </view>
      </view>
    </view>

    <view class="system-products">
      <view v-for="product in products" :key="product.id" class="system-product" role="button" :aria-label="`查看${product.title}`" @tap="openProduct(product)">
        <image :src="asset(`product-${product.image}`)" mode="widthFix" />
        <text class="system-product__name">{{ product.title }}</text>
        <text class="system-product__arrow" aria-hidden="true">›</text>
      </view>
    </view>

    <view class="system-apps">
      <view class="system-heading system-heading--lines">小叮当最强应用排行</view>
      <view class="system-apps__grid">
        <view v-for="app in apps" :key="app.image" class="system-app" :class="`system-app--${app.image}`" role="button" :aria-label="`查看${app.title}`" @tap="openApp(app)">
          <image class="system-app__cover" :src="asset(`app-${app.image}`)" mode="scaleToFill" lazy-load />
          <text v-if="app.image === 'showcase'" class="system-app__title">{{ app.title }}</text>
          <image
            class="system-app__badge"
            :src="`/static/system/system-app-badge-${app.badge}.png`"
            mode="aspectFit"
            lazy-load
            aria-hidden="true"
          />
        </view>
      </view>

      <view class="system-heading system-heading--lines system-features__heading">核心应用</view>
      <view class="system-features">
        <view v-for="(feature, index) in visibleFeatures" :key="feature.title" class="system-feature" @tap="showFeature(feature)">
          <text class="system-feature__number">{{ index + 1 }}</text>
          <image
            class="system-feature__icon"
            :src="`/static/system/system-feature-${feature.icon}.png`"
            mode="aspectFit"
            aria-hidden="true"
          />
          <text class="system-feature__title">{{ feature.title }}</text>
          <button class="system-feature__button" :aria-label="`查看${feature.title}详情`" @tap.stop="showFeature(feature)">详情</button>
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
          <view class="system-problem__description">
            <view v-for="line in problem.lines" :key="line" class="system-problem__line">{{ line }}</view>
          </view>
        </view>
      </view>
      <button class="system-more" @tap="openProblems">
        <text class="system-more__label">展开更多</text>
        <view class="system-more__icon" aria-hidden="true" />
      </button>
    </view>

    <view class="system-cases">
      <view class="system-heading">TA们都在用</view>
      <view class="system-cases__rows">
        <image
          v-for="(row, index) in caseRows"
          :key="row.label"
          class="system-cases__row"
          :src="asset(`case-row-${index + 1}`)"
          :style="{ height: `${row.height * 750 / 1080}rpx` }"
          :aria-label="row.label"
          mode="scaleToFill"
          lazy-load
        />
      </view>
      <text class="system-cases__caption">部分商家展示...</text>
      <button class="system-contact" open-type="contact">立即搭建你的专属门店系统</button>
    </view>
    <ShareFloatBtn />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { onShareAppMessage, onShareTimeline } from '@dcloudio/uni-app';
import { getEnterpriseList } from '@/api/activity.js';
import { featureDetailPath } from '@/config/featureDetails.js';
import { entryAppShare, entryTimelineShare } from '@/utils/entryShare.js';
import { usePageTracking } from '@/utils/usePageTracking.js';

const asset = (file) => `/static/system/system-${file}.${file === 'hero-phone' ? 'png' : 'jpg'}`;
const expanded = ref(false);
const introVideo = ref(null);

const benefits = [
  { title: '提升 80% 转化率', description: '信任前置 + 谈单辅助' },
  { title: '0 成本获客裂变', description: '零成本获客工具' },
  { title: '经营一站式掌控', description: '客资、成交、房态都看得见' },
];
const products = [
  { id: 22, title: '门店系统', image: 'store', detailKey: 'onlineStore' },
  { id: 19, title: 'AI销售', image: 'ai' },
  { id: 18, title: '获客工具', image: 'leads' },
  { id: 17, title: 'CRM管理系统', image: 'crm' },
];
const apps = [
  { title: '电子请帖', image: 'invitation', badge: 'gold', detailKey: 'invitation' },
  { title: '服务笔记', image: 'notes', badge: 'silver', detailKey: 'serviceNotes' },
  { title: '会所展示', image: 'showcase', badge: 'bronze', detailKey: 'clubShowcase' },
];
const features = [
  { title: '客户浏览轨迹', icon: 'browse-trail', detailKey: 'browseTrail' },
  { title: '经营数据看板', icon: 'ai-assistant', detailKey: 'businessBoard' },
  { title: 'AI销售建议', icon: 'sales-advice', detailKey: 'salesAdvice' },
  { title: '宝妈站台', icon: 'browse-trail', detailKey: 'momEndorsement' },
  { title: '智能销售', icon: 'ai-assistant', detailKey: 'smartSales' },
  { title: '宝妈孕期助手', icon: 'sales-advice', detailKey: 'pregnancyHelper' },
  { title: '排房系统', icon: 'ai-assistant', detailKey: 'roomScheduling' },
  { title: '月子中心实战知识库', icon: 'browse-trail', detailKey: 'knowledgeBase' },
  { title: '客户投诉建议', icon: 'sales-advice', detailKey: 'complaints' },
  { title: '护理管理', icon: 'browse-trail', detailKey: 'nursingCare' },
];
const visibleFeatures = computed(() => expanded.value ? features : features.slice(0, 3));

const problems = [
  {
    id: 2,
    title: '签单低效',
    image: 'signing',
    lines: ['月子中心如何10分钟内完成签单？', '解决邀约不进店｜加微不回复｜签单率低下', '信任难以建立｜大量客资浪费'],
  },
  {
    id: 3,
    title: '降价打折',
    image: 'discount',
    orange: true,
    lines: ['月子中心客户总想要打折怎么办？', '解决不打折签不了｜利润越来越薄'],
  },
  {
    id: 4,
    title: '转化率低下',
    image: 'conversion',
    lines: ['销售说不清会所价值，转化率极低？', '销售介绍毫无亮点｜高价值服务讲不清'],
  },
  {
    id: 5,
    title: '获客成本高',
    image: 'cost',
    orange: true,
    lines: ['如何0成本搞定线上获客？', '解决不投钱没客户｜客资成本高｜流量依靠平台'],
  },
];
// 按 1080px 宽的系统页设计稿连续切片，保留原稿里的标题和手机截图。
const caseRows = [
  { height: 632, label: '艾呗丽月子中心、瑷玥阁月子中心' },
  { height: 616, label: '安贝之家月子中心、东方爱堡月子中心' },
  { height: 610, label: '花蔓溪谷月子中心、宜宾槿玥荟月子中心' },
  { height: 617, label: '享悦时光月子会所、笃爱皇后月子中心' },
  { height: 640, label: '天津悠月母婴国际会所、越溪国际母婴月子会所' },
];

function openProduct(product) {
  const detailPath = product?.detailKey ? featureDetailPath(product.detailKey) : '';
  if (detailPath) {
    uni.navigateTo({ url: detailPath });
    return;
  }
  const id = typeof product === 'object' ? product?.id : product;
  uni.navigateTo({ url: `/pages/customer/index?serviceId=${id}` });
}

function showFeature(feature) {
  const detailPath = feature?.detailKey ? featureDetailPath(feature.detailKey) : '';
  if (detailPath) {
    uni.navigateTo({ url: detailPath });
    return;
  }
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
.system-hero__title { font-size: 56rpx; font-weight: 700; line-height: 1.2; }
.system-hero__subtitle { margin-top: 18rpx; font-size: 34rpx; color: #32394b; }
.system-hero__showcase { position: relative; height: 490rpx; margin-top: 22rpx; text-align: left; }
.system-hero__phone { display: block; width: 437rpx; }
.system-hero__benefits { position: absolute; left: 61%; right: 20rpx; top: 69rpx; }
.system-hero__benefit { display: flex; flex-direction: column; gap: 5rpx; padding-left: 16rpx; margin-bottom: 28rpx; border-left: 6rpx solid #3976ec; }
.system-hero__benefit:last-of-type { margin-bottom: 15rpx; }
.system-hero__benefit-title,
.system-hero__benefit-description {
  transform: skewX(-11deg);
  transform-origin: left center;
}
.system-hero__benefit-title { color: #1d4d8c; font-size: 29rpx; font-weight: 700; }
.system-hero__benefit-description { color: #424d60; font-size: 20rpx; line-height: 1.35; }
.system-hero__video { width: fit-content; margin: 0; padding: 0 13rpx; border-radius: 40rpx; color: #2355a9; background: #e7efff; font-size: 23rpx; line-height: 43rpx; }

.system-products { position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14rpx 20rpx; margin-top: -86rpx; padding: 0 30rpx 51rpx; }
.system-product { position: relative; overflow: hidden; border-radius: 20rpx; background: #e8f0ff; color: #fff; }
.system-product image { display: block; width: 100%; }
.system-product__name, .system-product__arrow { position: absolute; top: 25rpx; line-height: 38rpx; }
.system-product__name { left: 20rpx; font-size: 34rpx; font-weight: 700; }
.system-product__arrow { right: 24rpx; font-size: 43rpx; }
.system-heading { text-align: center; font-size: 42rpx; font-weight: 650; line-height: 1.4; }
.system-heading--lines { display: flex; align-items: center; justify-content: center; gap: 12rpx; }
.system-heading--lines::before, .system-heading--lines::after { content: ''; width: 59rpx; height: 4rpx; background: linear-gradient(90deg, transparent, #2d6ce7); }
.system-heading--lines::after { transform: scaleX(-1); }

.system-apps { padding: 49rpx 30rpx 37rpx; background: linear-gradient(#e0e9fc, #e3edff); }
.system-apps__grid { display: grid; grid-template-columns: 1.75fr 1fr; grid-template-rows: repeat(2, 171rpx); gap: 16rpx 18rpx; margin-top: 42rpx; }
.system-app { position: relative; border-radius: 18rpx; background: #f8fbff; box-shadow: 0 10rpx 20rpx rgba(31, 73, 147, .11); }
.system-app--invitation { grid-row: span 2; }
.system-app__cover { display: block; width: 100%; height: 100%; border-radius: inherit; }
.system-app__title {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding-left: 76rpx;
  border-radius: 18rpx 18rpx 0 0;
  background: linear-gradient(110deg, #164bc3, #76a8f1);
  color: #fff;
  font-size: 31rpx;
  line-height: 50rpx;
  text-align: center;
}
.system-app__badge { position: absolute; top: -5rpx; left: -1rpx; width: 76rpx; height: 73rpx; }
.system-app--invitation .system-app__badge { top: -8rpx; width: 112rpx; height: 107rpx; }
.system-features__heading { margin: 68rpx 0 21rpx; }
.system-features { display: flex; flex-direction: column; gap: 16rpx; }
.system-feature { display: flex; align-items: center; gap: 13rpx; min-height: 93rpx; padding: 0 19rpx; border-radius: 16rpx; background: #fff; box-shadow: 0 7rpx 15rpx rgba(33, 75, 158, .07); }
.system-feature__number { min-width: 31rpx; text-align: center; font-weight: 750; font-size: 28rpx; }
.system-feature__icon { display: block; flex: 0 0 59rpx; width: 59rpx; height: 59rpx; }
.system-feature__title { flex: 1; min-width: 0; font-size: 35rpx; font-weight: 600; }
.system-feature__button { min-width: 94rpx; margin: 0; padding: 0 12rpx; border-radius: 25rpx; background: #2462c9; color: #fff; font-size: 30rpx; line-height: 48rpx; }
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
.system-more--features { width: 398rpx; height: 78rpx; background: #d5e3fb; }
.system-more__label {
  font-size: 30rpx;
  line-height: 38rpx;
}
.system-more--features .system-more__label { font-size: 38rpx; line-height: 46rpx; }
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
.system-problem__copy { position: absolute; top: 25%; left: 8%; right: 27%; }
.system-problem__title { display: inline-block; padding: 3rpx 13rpx; transform: skew(-4deg); background: linear-gradient(100deg, #2258a9, #082b62); color: #fff; font-size: 46rpx; line-height: 54rpx; font-weight: 750; }
.system-problem__title--orange { background: linear-gradient(100deg, #d5712e, #9d3717); }
.system-problem__description { margin-top: 21rpx; color: #313c50; font-size: 21rpx; line-height: 1.48; }
.system-problem__line { white-space: nowrap; }

.system-cases { padding: 60rpx 0 46rpx; }
.system-cases__rows { margin-top: 34rpx; }
.system-cases__row { display: block; width: 100%; }
.system-cases__caption { display: block; margin-top: 8rpx; color: #566479; font-size: 31rpx; text-align: center; }
.system-contact { width: fit-content; max-width: calc(100% - 56rpx); margin: 19rpx auto 0; padding: 0 28rpx; border-radius: 55rpx; background: #174bbc; color: #fff; font-size: 38rpx; line-height: 80rpx; }
.system-page button::after { border: 0; }
</style>
