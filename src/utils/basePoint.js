import { getTrackingStart, getTrackingEnd } from '@/api/activity.js'

/**
 * 开始访问埋点
 * @returns {Promise<number|string|null>} 埋点记录 id，失败返回 null
 */
const trackingStart = async (data) => {
  try {
    const response = await getTrackingStart(data)
    if (response && Number(response.code) === 200 && response.data !== undefined) {
      // 兼容旧逻辑，同时返回 id 供页面按实例自行保存
      uni.setStorageSync('trackingId', response.data)
      return response.data
    }
    return null
  } catch (error) {
    return null
  }
}

/**
 * 结束访问埋点
 * @param {number|string|{id: number|string}} idOrData 埋点记录 id
 */
const trackingEnd = async (idOrData) => {
  const id = idOrData && typeof idOrData === 'object' ? idOrData.id : idOrData
  if (!id) return null

  try {
    const response = await getTrackingEnd({ id })
    if (response && Number(response.code) === 200) {
      // 只清理自己的记录，避免页面切换时误删其他页面的 id
      if (String(uni.getStorageSync('trackingId')) === String(id)) {
        uni.removeStorageSync('trackingId')
      }
    }
    return response
  } catch (error) {
    return null
  }
}

export default {
  trackingStart,
  trackingEnd
}
