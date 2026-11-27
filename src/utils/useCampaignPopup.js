import { onHide, onShow, onUnload } from '@dcloudio/uni-app'
import { computed, ref, shallowRef, watch } from 'vue'
import { markedEntry } from '@/utils/entryAuth.js'

export function useCampaignPopup(pagePath) {
  const pageVisible = ref(false)
  const popupEntry = shallowRef(null)
  const popupVisible = computed(() => {
    return !!popupEntry.value && popupEntry.value === markedEntry.value
  })

  function showPopup() {
    const entry = markedEntry.value
    if (!pageVisible.value || !entry || entry.shownPopups.has(pagePath)) return
    entry.shownPopups.add(pagePath)
    popupEntry.value = entry
  }

  function closePopup() {
    popupEntry.value = null
  }

  // #ifdef MP-WEIXIN
  onShow(() => {
    pageVisible.value = true
    showPopup()
  })
  onHide(() => { pageVisible.value = false })
  onUnload(() => {
    if (popupVisible.value) uni.showTabBar({ animation: false })
  })

  watch(markedEntry, showPopup)
  watch(() => pageVisible.value && popupVisible.value, (visible) => {
    if (visible) uni.hideTabBar({ animation: false })
    else uni.showTabBar({ animation: false })
  })
  // #endif

  return { popupVisible, closePopup }
}
