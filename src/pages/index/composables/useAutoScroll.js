import { computed, getCurrentInstance, nextTick, ref, watch } from 'vue';

const TOUCH_RESUME_MS = 1400;
const DRAG_THRESHOLD = 7;

export function useAutoScroll({ selector, group, active, speed }) {
  const page = getCurrentInstance().proxy;
  const period = ref(0);
  const visible = ref(false);
  const paused = ref(false);
  const dragOffset = ref(0);
  let resumeTimer;
  let gesture;
  let suppressTapUntil = 0;

  const copies = computed(() => period.value ? 3 : 1);
  const animationStyle = computed(() => ({
    '--loop-distance': `${-period.value}px`,
    animationDuration: `${period.value / speed}s`,
    animationPlayState: visible.value && !paused.value ? 'running' : 'paused',
  }));
  const dragStyle = computed(() => ({ transform: `translate3d(${-dragOffset.value}px, 0, 0)` }));

  function onTouchStart({ touches } = {}) {
    if (!period.value || !touches?.length || gesture) return;
    clearTimeout(resumeTimer);
    const { clientX, clientY } = touches[0];
    gesture = { x: clientX, y: clientY, startOffset: dragOffset.value, axis: '' };
    paused.value = true;
  }

  function onTouchMove({ touches } = {}) {
    if (!gesture || !touches?.length) return;
    const dx = touches[0].clientX - gesture.x;
    const dy = touches[0].clientY - gesture.y;
    if (!gesture.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= DRAG_THRESHOLD) {
      gesture.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }
    if (gesture.axis !== 'x') return;

    // 每组内容完全相同，跨过一组宽度时可以无感回到等价位置。
    const length = period.value;
    const offset = gesture.startOffset - dx;
    dragOffset.value = ((offset % length) + length) % length;
  }

  function onTouchEnd({ touches } = {}) {
    if (!gesture || touches?.length) return;
    if (gesture.axis) suppressTapUntil = Date.now() + 250;
    gesture = undefined;
    resumeTimer = setTimeout(() => { paused.value = false; }, TOUCH_RESUME_MS);
  }

  watch(active, async (enabled, _, onCleanup) => {
    if (!enabled) return;
    let disposed = false;
    let observer;
    onCleanup(() => {
      disposed = true;
      observer?.disconnect();
      clearTimeout(resumeTimer);
      visible.value = false;
      paused.value = false;
      gesture = undefined;
    });

    await nextTick();
    if (disposed) return;
    observer = uni.createIntersectionObserver(page);
    observer.relativeToViewport().observe(selector, ({ intersectionRatio }) => {
      if (disposed) return;
      visible.value = intersectionRatio > 0;
      if (!visible.value) return;
      const query = uni.createSelectorQuery().in(page);
      query.select(selector).boundingClientRect();
      query.select(group).boundingClientRect();
      query.exec(([viewport, content]) => {
        if (disposed || !viewport || !content) return;
        const nextPeriod = content.width > viewport.width ? content.width : 0;
        if (period.value !== nextPeriod) {
          period.value = nextPeriod;
          dragOffset.value = 0;
          gesture = undefined;
          paused.value = false;
        }
      });
    });
  }, { immediate: true, flush: 'post' });

  return { copies, animationStyle, dragStyle, onTouchStart, onTouchMove, onTouchEnd, canTap: () => Date.now() >= suppressTapUntil };
}
