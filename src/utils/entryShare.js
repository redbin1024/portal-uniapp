import { ENTRY_MARKER, isEntryLoginRequired } from '@/utils/entryAuth.js'
import { getCurrentPageUrl } from '@/utils/route.js'

function shareQuery(query = '') {
  const entries = query.replace(/^\?/, '').split('&').filter((entry) => {
    return entry && entry.split('=')[0] !== ENTRY_MARKER
  })
  if (isEntryLoginRequired()) entries.push(`${ENTRY_MARKER}=1`)
  return entries.join('&')
}

export function withEntryAppShare(options = {}) {
  const path = options.path || getCurrentPageUrl()
  if (!path) return options
  const separator = path.indexOf('?')
  const route = separator === -1 ? path : path.slice(0, separator)
  const query = shareQuery(separator === -1 ? '' : path.slice(separator + 1))
  return { ...options, path: query ? `${route}?${query}` : route }
}

export function withEntryTimelineShare(options = {}) {
  const path = options.query == null ? getCurrentPageUrl() : ''
  const separator = path.indexOf('?')
  const fallback = separator < 0 ? '' : path.slice(separator + 1)
  return { ...options, query: shareQuery(options.query ?? fallback) }
}

export function entryAppShare(buildShare) {
  return (event) => withEntryAppShare(buildShare(event))
}

export function entryTimelineShare(buildShare) {
  return (event) => withEntryTimelineShare(buildShare(event))
}
