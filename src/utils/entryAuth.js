import { HOME_PAGE, LOGIN_PAGE } from '@/config/auth.js'
import { getPath } from '@/utils/route.js'

let entryLoginRequired = false

export function updateEntryLoginRequirement({ path, query } = {}) {
  const route = getPath(path)
  // 从微信授权界面返回登录页时，保留本次入口的登录要求。
  if (!route || route === LOGIN_PAGE) return
  entryLoginRequired = route === HOME_PAGE && String(query?.loginRequired ?? '') === '1'
}

export function isEntryLoginRequired() {
  return entryLoginRequired
}
