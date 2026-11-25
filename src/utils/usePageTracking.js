import { onShow, onHide, onUnload } from '@dcloudio/uni-app'
import basePoint from '@/utils/basePoint.js'

/**
 * 页面访问埋点
 *
 * - lifecycle 为 'show-hide'（默认，适用于列表/tab 页）：onShow 开始，onHide 结束
 * - lifecycle 为 'unload'（适用于详情页）：调用返回的 start() 开始，onUnload 结束
 *
 * 埋点 id 保存在当前页面实例内，多个页面之间互不覆盖；
 * 页面切走后再次 onShow 会重新开始一段新的访问记录。
 *
 * @param {() => ({ visitModule: string, visitContent: string } | null | undefined)} getPayload
 *   返回本次埋点参数；返回空值表示跳过上报（如详情数据未加载成功）
 * @param {{ lifecycle?: 'show-hide' | 'unload' }} [options]
 * @returns {{ start: () => (Promise<number|string|null>|null), end: () => Promise<void> }}
 */
export function usePageTracking(getPayload, { lifecycle = 'show-hide' } = {}) {
  let task = null

  const start = () => {
    if (task) return task
    const payload = getPayload()
    if (!payload) return null
    task = basePoint.trackingStart(payload)
    return task
  }

  const end = async () => {
    const current = task
    // 先清空任务：避免重复结束，也允许下一段访问立即开始
    task = null
    if (!current) return
    const trackingId = await current
    if (trackingId) await basePoint.trackingEnd({ id: trackingId })
  }

  if (lifecycle === 'show-hide') {
    onShow(start)
    onHide(end)
  }
  onUnload(end)

  return { start, end }
}
