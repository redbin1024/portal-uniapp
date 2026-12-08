<template>
  <view
    class="tool-popup"
    :class="[`tool-popup--${variant}`, { 'tool-popup--closing': closing }]"
    role="dialog"
    :aria-label="campaign.title"
    @touchmove.stop.prevent="preventScroll"
  >
    <view
      class="tool-popup__panel"
      :class="{ 'tool-popup__panel--ready': artworkReady }"
      :style="{ '--popup-exit-duration': `${exitDuration}ms` }"
      @animationend.self="finishClose"
    >
      <view class="tool-popup__artwork">
        <image
          class="tool-popup__image"
          :src="`/static/home-v3/${variant}-popup.png`"
          mode="scaleToFill"
          :aria-label="variant === 'acquisition' ? '门店城市和门店房量示意' : campaign.title"
          @load="artworkReady = true"
          @error="closeWithAnimation"
        />
        <template v-for="target in claimTargets" :key="target.position">
          <button
            v-if="phoneAuthorized"
            class="tool-popup__claim tool-popup__claim--status"
            :class="`tool-popup__claim--${target.position}`"
            :disabled="submitting || closing"
            @tap="retryReport"
          >{{ submitting ? '提交中' : '重新提交' }}</button>
          <button
            v-else
            class="tool-popup__claim"
            :class="[`tool-popup__claim--${target.position}`, { 'tool-popup__claim--status': submitting }]"
            open-type="getPhoneNumber"
            :disabled="submitting || closing"
            :aria-label="target.label"
            @getphonenumber="onGetPhoneNumber"
          >{{ submitting ? '提交中' : '' }}</button>
        </template>
      </view>
      <text class="tool-popup__notice">授权手机号用于记录申请及后续联系</text>
      <button class="tool-popup__close" aria-label="关闭弹窗" :disabled="submitting || closing" @tap="closeWithAnimation">
        <text aria-hidden="true">×</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue';
import { loginWithPhoneCode, isLoggedIn } from '@/utils/auth.js';
import { getTrackingStart, getTrackingEnd } from '@/api/activity.js';

const emit = defineEmits(['close']);
const props = defineProps({
  variant: { type: String, default: 'management' },
});

const campaigns = {
  management: { title: '0元获取管理工具', button: '免费获取', module: '首页', event: '弹窗申请管理工具' },
  acquisition: { title: '同城获客体验申请', button: '领取名额', module: '获客', event: '弹窗申请获客体验' },
};

const campaign = computed(() => campaigns[props.variant]);
const primaryTarget = computed(() => ({ position: 'primary', label: campaign.value.button }));
const claimTargets = computed(() => props.variant === 'acquisition'
  ? [{ position: 'apply', label: '提交申请' }, primaryTarget.value]
  : [primaryTarget.value]);
const artworkReady = ref(false);
const closing = ref(false);
const submitting = ref(false);
const phoneAuthorized = ref(false);
const trackingOptions = { silent: true, sensitive: true };
const exitDuration = 210;
let closeTimer;
let closeEmitted = false;

function finishClose() {
  if (!closing.value || closeEmitted) return;
  closeEmitted = true;
  clearTimeout(closeTimer);
  emit('close');
}

function closeWithAnimation() {
  if (closing.value) return;
  closing.value = true;
  closeTimer = setTimeout(finishClose, exitDuration + 50);
}

onUnmounted(() => clearTimeout(closeTimer));

function preventScroll() {}

async function reportClaim(phoneCode) {
  if (submitting.value || closing.value) return;
  submitting.value = true;

  try {
    if (phoneCode) {
      await loginWithPhoneCode(phoneCode, { silent: true });
      phoneAuthorized.value = true;
    }

    const { module, event } = campaign.value;
    const result = await getTrackingStart({ visitModule: module, visitContent: event }, trackingOptions);
    if (!result?.data) throw new Error('上报未返回记录ID');

    getTrackingEnd({ id: result.data }, trackingOptions).catch(() => {});
    closeWithAnimation();
    uni.showToast({ title: '申请已提交', icon: 'success' });
  } catch {
    phoneAuthorized.value = phoneAuthorized.value && isLoggedIn();
    uni.showToast({
      title: phoneAuthorized.value ? '提交失败，请重试' : '手机号授权未完成，请重试',
      icon: 'none',
    });
  } finally {
    submitting.value = false;
  }
}

function onGetPhoneNumber({ detail } = {}) {
  if (submitting.value || phoneAuthorized.value || closing.value) return;
  if (!detail?.code) {
    const declined = /deny|cancel/i.test(detail?.errMsg || '');
    uni.showToast({ title: declined ? '已取消手机号授权' : '无法获取手机号授权，请重试', icon: 'none' });
    return;
  }
  reportClaim(detail.code);
}

function retryReport() {
  if (closing.value || submitting.value) return;
  if (!isLoggedIn()) {
    phoneAuthorized.value = false;
    uni.showToast({ title: '请重新授权手机号', icon: 'none' });
    return;
  }
  reportClaim();
}
</script>


<style scoped>
.tool-popup {
  position: fixed;
  inset: 0;
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, .8);
  animation: tool-popup-fade-in 220ms ease-out both;
}

.tool-popup--management { background: rgba(0, 0, 0, .61); }
.tool-popup--closing { animation: tool-popup-fade-out 210ms ease-in both; }

.tool-popup__panel {
  position: relative;
  width: 90.7vw;
  max-width: 56vh;
  opacity: 0;
}
.tool-popup--acquisition .tool-popup__panel { width: 79.1vw; max-width: 54vh; }
.tool-popup__panel--ready { animation: tool-popup-enter 360ms cubic-bezier(.2, .75, .29, 1) both; }
.tool-popup--closing .tool-popup__panel { animation: tool-popup-exit var(--popup-exit-duration) ease-in both; }

.tool-popup__artwork { position: relative; height: 0; padding-top: 136.735%; }
.tool-popup--acquisition .tool-popup__artwork { padding-top: 143.56%; }
.tool-popup__image { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }

.tool-popup__claim {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  border-radius: 999rpx;
  background: transparent;
  color: #fff;
  font-size: 30rpx;
  font-weight: 600;
  line-height: 1;
}
.tool-popup__claim::after,
.tool-popup__close::after { border: 0; }
.tool-popup--management .tool-popup__claim--primary { left: 18.37%; top: 79.55%; width: 60.51%; height: 10.37%; }
.tool-popup--acquisition .tool-popup__claim--primary { left: 7.14%; top: 89.23%; width: 84.08%; height: 9.95%; }
.tool-popup--acquisition .tool-popup__claim--apply { left: 22.83%; top: 63.87%; width: 52.58%; height: 6.28%; border-radius: 5rpx; }
.tool-popup__claim--status,
.tool-popup__claim--status[disabled] { color: #fff; background: #e93622; }
.tool-popup__claim--apply.tool-popup__claim--status { background: #3279f4; font-size: 23rpx; }
.tool-popup__claim:not(.tool-popup__claim--status)[disabled] { background: transparent; }
.tool-popup__claim[disabled], .tool-popup__close[disabled] { opacity: .8; }

.tool-popup__notice {
  position: absolute;
  top: calc(100% + 6rpx);
  left: 0;
  right: 0;
  color: #f5f7fb;
  text-align: center;
  font-size: 20rpx;
  line-height: 29rpx;
}
.tool-popup--management .tool-popup__notice { top: 92.5%; color: #25456b; }

.tool-popup__close {
  position: absolute;
  top: calc(100% + 41rpx);
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80rpx;
  height: 80rpx;
  margin: 0 0 0 -40rpx;
  padding: 0;
  background: transparent;
  color: #fff;
}
.tool-popup--management .tool-popup__close { top: calc(100% + 12rpx); }
.tool-popup__close text {
  width: 56rpx;
  height: 56rpx;
  box-sizing: border-box;
  border: 2rpx solid rgba(255,255,255,.85);
  border-radius: 50%;
  background: rgba(25, 29, 42, .28);
  font-size: 40rpx;
  line-height: 50rpx;
  font-weight: 400;
  text-align: center;
}

@keyframes tool-popup-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes tool-popup-fade-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes tool-popup-enter {
  from { opacity: 0; transform: translate3d(0, 38rpx, 0) scale(.92); }
  70% { opacity: 1; transform: translate3d(0, -5rpx, 0) scale(1.012); }
  to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
@keyframes tool-popup-exit {
  from { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  to { opacity: 0; transform: translate3d(0, 24rpx, 0) scale(.95); }
}
@media (prefers-reduced-motion: reduce) {
  .tool-popup, .tool-popup--closing, .tool-popup__panel--ready, .tool-popup--closing .tool-popup__panel { animation-duration: 1ms; }
}
</style>
