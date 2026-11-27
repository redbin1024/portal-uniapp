import { shallowRef } from 'vue'
import { LOGIN_PAGE } from '@/config/auth.js'
import { getPath } from '@/utils/route.js'

export const ENTRY_MARKER = 'loginRequired'
export const CAMPAIGN_PAGES = new Set([
  '/pages/index/index',
  '/pages/winthecustomer/index',
  '/pages/system/index',
])

export const markedEntry = shallowRef(null)

export function updateEntryLoginRequirement({ path, query } = {}) {
  const route = getPath(path)
  if (!route || route === LOGIN_PAGE) return

  if (String(query?.[ENTRY_MARKER] ?? '') !== '1') {
    markedEntry.value = null
  } else if (!markedEntry.value) {
    markedEntry.value = { shownPopups: new Set() }
  }
}

export function isEntryLoginRequired() {
  return markedEntry.value !== null
}
