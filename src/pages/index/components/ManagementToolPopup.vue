<template>
  <view class="tool-popup" :class="`tool-popup--${variant}`" role="dialog" :aria-label="campaign.title" @touchmove.stop.prevent="preventScroll">
    <view class="tool-popup__panel">
      <view class="tool-popup__artwork">
        <image class="tool-popup__image" :src="`/static/home-v3/${variant}-popup.webp`" mode="scaleToFill" />
        <template v-if="variant === 'acquisition'">
          <text class="tool-popup__acquisition-subtitle">同城获客体验申请</text>
          <view class="tool-popup__store-info">
            <text class="tool-popup__store-title">门店信息</text>
            <text class="tool-popup__store-field">门店城市</text>
            <text class="tool-popup__store-field">门店房量</text>
          </view>
        </template>
        <text v-if="variant === 'system'" class="tool-popup__system-subtitle">月子中心签单与运营实用资料</text>
        <text class="tool-popup__notice">授权手机号用于记录申请及后续联系</text>
        <button
          v-if="phoneAuthorized"
          class="tool-popup__claim"
          :disabled="submitting"
          :loading="submitting"
          @tap="retryReport"
        >{{ submitting ? '提交中' : '重新提交' }}</button>
        <button
          v-else
          class="tool-popup__claim"
          open-type="getPhoneNumber"
          :disabled="submitting"
          :loading="submitting"
          @getphonenumber="onGetPhoneNumber"
        >{{ submitting ? '提交中' : campaign.button }}</button>
      </view>
      <button class="tool-popup__close" aria-label="关闭弹窗" :disabled="submitting" @tap="emit('close')">×</button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref } from 'vue';
import { loginWithPhoneCode, isLoggedIn } from '@/utils/auth.js';
import { getTrackingStart, getTrackingEnd } from '@/api/activity.js';

const emit = defineEmits(['close']);
const props = defineProps({
  variant: { type: String, default: 'management' },
});

const campaigns = {
  management: { title: '0元获取管理工具', button: '免费获取', module: '首页', event: '弹窗申请管理工具' },
  acquisition: { title: '同城获客体验申请', button: '领取名额', module: '获客', event: '弹窗申请获客体验' },
  system: { title: '月子中心签单与运营资料包', button: '领取资料', module: '系统', event: '弹窗申请运营资料' },
};

const campaign = computed(() => campaigns[props.variant]);
const submitting = ref(false);
const phoneAuthorized = ref(false);
const trackingOptions = { silent: true, sensitive: true };

function preventScroll() {}

async function reportClaim(phoneCode) {
  if (submitting.value) return;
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
    emit('close');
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
  if (submitting.value || phoneAuthorized.value) return;
  if (!detail?.code) {
    const declined = /deny|cancel/i.test(detail?.errMsg || '');
    uni.showToast({ title: declined ? '已取消手机号授权' : '无法获取手机号授权，请重试', icon: 'none' });
    return;
  }
  reportClaim(detail.code);
}

function retryReport() {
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
  background: rgba(12, 21, 35, 0.6);
}

.tool-popup__panel {
  width: 660rpx;
  max-width: 82vw;
  max-width: min(88vw, 65vh);
  padding-bottom: env(safe-area-inset-bottom);
}

.tool-popup__artwork {
  position: relative;
  height: 0;
  padding-top: 136.735%;
}

.tool-popup__image {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.tool-popup__notice {
  position: absolute;
  top: 75.4%;
  left: 7%;
  right: 10%;
  color: #25456b;
  font-size: 20rpx;
  text-align: center;
}

.tool-popup__claim,
.tool-popup__close {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  line-height: 1;
  color: #fff;
}

.tool-popup__claim {
  position: absolute;
  inset: 79.55% auto auto 18.35%;
  margin: 0;
  width: 60.5%;
  height: 10.4%;
  border-radius: 80rpx;
  background: transparent;
  font-size: 38rpx;
  letter-spacing: 2rpx;
  font-weight: 600;
}

.tool-popup__close {
  width: 62rpx;
  height: 62rpx;
  margin: 22rpx auto 0;
  border: 2rpx solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  background: rgba(16, 25, 44, 0.24);
  font-size: 45rpx;
  font-weight: 300;
}

.tool-popup__claim::after,
.tool-popup__close::after {
  border: none;
}

.tool-popup--acquisition .tool-popup__artwork { padding-top: 143.56%; }
.tool-popup--system .tool-popup__artwork { padding-top: 154.24%; }
.tool-popup--system .tool-popup__panel { max-width: min(84vw, 55vh); }

.tool-popup__acquisition-subtitle {
  position: absolute;
  top: 21.4%;
  left: 8%;
  right: 8%;
  color: #542f22;
  font-size: 32rpx;
  font-weight: 700;
  text-align: center;
}

.tool-popup__store-info {
  position: absolute;
  top: 39.15%;
  left: 12.5%;
  width: 72.25%;
  box-sizing: border-box;
  padding: 20rpx 33rpx 23rpx;
  border-radius: 11rpx;
  background: #fff;
  box-shadow: 0 6rpx 25rpx rgba(92, 58, 26, 0.14);
}

.tool-popup__store-title {
  display: block;
  margin-bottom: 16rpx;
  text-align: center;
  font-size: 25rpx;
  font-weight: 700;
}

.tool-popup__store-field {
  display: block;
  margin-top: 12rpx;
  padding: 0 17rpx;
  border-radius: 5rpx;
  color: #766d66;
  background: #f8f5f2;
  font-size: 25rpx;
  line-height: 59rpx;
}

.tool-popup--acquisition .tool-popup__notice { top: 68%; color: #694838; }
.tool-popup--system .tool-popup__notice { top: 86.3%; color: #fff; }
.tool-popup--acquisition .tool-popup__claim { inset: 89.23% auto auto 7.15%; width: 84.07%; height: 9.95%; }
.tool-popup--system .tool-popup__claim { inset: 90.03% auto auto 3.2%; width: 87.09%; height: 9.1%; }

.tool-popup__system-subtitle {
  position: absolute;
  top: 35.2%;
  left: 11%;
  width: 52%;
  color: #a93c26;
  text-align: center;
  font-size: 20rpx;
  font-weight: 600;
}
</style>
