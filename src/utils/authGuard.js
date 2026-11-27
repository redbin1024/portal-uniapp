import { LOGIN_PAGE } from '@/config/auth.js'
import { CAMPAIGN_PAGES, isEntryLoginRequired } from '@/utils/entryAuth.js'
import { isLoggedIn } from '@/utils/token.js'
import { buildLoginUrl, getCurrentPageUrl, getPath, setPendingRedirect } from '@/utils/route.js'

let openingLogin = false

export function enforceEntryLogin() {
  if (openingLogin || !isEntryLoginRequired() || isLoggedIn()) return
  const target = getCurrentPageUrl()
  const path = getPath(target)
  if (!path || path === LOGIN_PAGE || CAMPAIGN_PAGES.has(path)) return

  openingLogin = true
  setPendingRedirect(target)
  uni.reLaunch({
    url: buildLoginUrl({ from: 'entry' }),
    complete: () => { openingLogin = false },
  })
}
