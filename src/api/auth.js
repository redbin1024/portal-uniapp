import { post } from '@/utils/request.js'
import config from '@/config/env.js'
import { AUTH_CONFIG } from '@/config/auth.js'
import { getTenantId } from '@/utils/token.js'

export function getMiniProgramAppId() {
  // #ifdef MP-WEIXIN
  try {
    const accountInfo = uni.getAccountInfoSync()
    const appId = accountInfo && accountInfo.miniProgram && accountInfo.miniProgram.appId
    if (appId) return appId
  } catch (error) {
    console.warn('[auth] getAccountInfoSync failed:', error)
  }
  // #endif
  return config.appId
}

export function buildPhoneLoginPayload({ code, phoneCode }) {
  return {
    code,
    phoneCode,
    appid: getMiniProgramAppId(),
    clientId: AUTH_CONFIG.clientId,
    grantType: AUTH_CONFIG.grantType,
    tenantId: getTenantId()
  }
}

/**
 * 微信小程序手机号登录（官网 grantType = website_phone）
 * @param {object} params
 * @param {string} params.code uni.login() 返回的 code
 * @param {string} params.phoneCode getPhoneNumber 返回的 e.detail.code
 */
export function storeUserInfo({ code, phoneCode }, { silent = false } = {}) {
  const tenantId = getTenantId()
  // 每次新建 header，requestInterceptor 会原地修改
  const header = {
    'Content-Type': 'application/json;charset=UTF-8',
    Clientid: AUTH_CONFIG.clientId
  }
  header[AUTH_CONFIG.tenantIdHeader] = tenantId

  return post(AUTH_CONFIG.loginPath, buildPhoneLoginPayload({ code, phoneCode }), {
    header,
    loading: false,
    silent,
    sensitive: true
  })
}
