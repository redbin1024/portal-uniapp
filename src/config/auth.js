// 登录授权相关常量（官网小程序，见《授权登录与埋点对接文档》）
export const AUTH_CONFIG = Object.freeze({
  // 官网小程序固定使用总部租户
  tenantId: '000000',
  tenantIdHeader: 'X-Tenant-ID',
  // 官网小程序在 sys_client 的 clientId，该记录的 grantType 必须包含 website_phone
  clientId: '428a8310cd442757ae699df5d894f051',
  // 官网用户独立落在 biz_website_user，不能使用商家端的 phone
  grantType: 'website_phone',
  loginPath: 'auth/login_phone_wx'
})

export const LOGIN_PAGE = '/pages/login/index'
export const HOME_PAGE = '/pages/index/index'

export const TAB_PAGES = new Set([
  '/pages/index/index',
  '/pages/system/index',
  '/pages/winthecustomer/index',
  '/pages/wisdom/index'
])
