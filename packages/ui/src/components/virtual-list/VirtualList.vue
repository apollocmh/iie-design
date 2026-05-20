<template>
  <div
    ref="listContainerRef"
    :class="[
      'iie-virtual-list',
      { 'iie-virtual-list--x-scrollable': columns.length > 0 },
      { 'iie-virtual-list--show-scrollbar': showScrollbar },
      { 'iie-virtual-list--printable': printable },
      className,
    ]"
    :style="{
      '--iie-virtual-list-transform-y': offsetTop + 'px',
    }"
    tabindex="0"
    @scroll="handleScroll"
    @wheel="catchWheel ? undefined : $emit('wheel', $event)"
  >
    <slot name="header">{{ header }}</slot>

    <div v-if="items.length === 0" class="iie-virtual-list-empty">
      <slot name="empty">{{ empty }}</slot>
    </div>

    <div
      v-else
      ref="itemsContainerRef"
      :class="['iie-virtual-list-items', itemsClassName]"
      :style="itemsContainerStyle"
    >
      <component
        :is="visibleItemsTag"
        ref="visibleItemsRef"
        class="iie-virtual-list-visible-items"
        :style="visibleItemsStyle"
        v-bind="visibleItemsProps"
      >
        <VirtualListItem
          v-for="item in visibleItems"
          :key="getItemKey(item)"
          :item="item"
          :index="getItemIndex(item)"
          :item-key="getItemKey(item)"
          :renderedCols="getRenderedCols(item)"
          :renderedItemWithCols="getRenderedItemWithCols(item)"
        >
          <template #default="slotProps">
            <slot
              name="item"
              :item="slotProps.item"
              :index="slotProps.index"
              :renderedCols="slotProps.renderedCols"
              :renderedItemWithCols="slotProps.renderedItemWithCols"
            >
              <component :is="ItemComponent" v-if="ItemComponent" v-bind="slotProps" />
            </slot>
          </template>
        </VirtualListItem>
      </component>
      <div ref="itemsFooter" :style="{ transform: `translateY(${offsetTop}px)` }">
        <slot name="after-items" :offsetTop="offsetTop" />
      </div>
      <div ref="footerRef" :style="{ transform: `translateY(${extraOffset + offsetTop}px)` }">
        <slot name="footer" :extraOffset="extraOffset" :offsetTop="offsetTop" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  useTemplateRef,
  ref,
  watch,
  reactive,
  shallowRef,
  computed,
  nextTick,
  onMounted,
  VNode,
  triggerRef,
} from 'vue'
import { useResizeObserver, useElementSize } from '@vueuse/core'
import { FenwickTree } from './FenwickTree'
import VirtualListItem from './VirtualListItem.vue'
import type { VirtualListProps, VirtualListExpose, ScrollState, IndexRange } from './types'
import { useProvideSimilarPanelContext } from './context'

//const footerRef = useTemplateRef('footerRef')
const { height: footerHeight } = useElementSize(useTemplateRef('footerRef'))
const { height: itemsFooterHeight } = useElementSize(useTemplateRef('itemsFooter'))
const props = withDefaults(defineProps<VirtualListProps>(), {
  virtual: true,
  showScrollbar: false,
  columns: () => [],
  items: () => [],
  itemMinSize: 0,
  itemEstimatedSize: 50,
  itemResizable: false,
  itemsStyle: () => ({}),
  visibleItemsTag: 'div',
  visibleItemsProps: () => ({}),
  ignoreItemResize: false,
  paddingTop: 0,
  paddingBottom: 0,
  applySessionIdToItemKey: true,
  printable: false,
  catchWheel: false,
  keyboardPageBottomOcclusion: 0,
  avoidSyncViewportOnListRefUpdated: false,
  overscan: 8,
  initStickyBottom: false,
})

const emit = defineEmits<{
  (e: 'scroll', event: Event): void
  (e: 'wheel', event: WheelEvent): void
  (e: 'resize', entry: ResizeObserverEntry): void
  (e: 'contentResize'): void
}>()

// ─── DOM refs ────────────────────────────────────────────────────────────────
const listContainerRef = ref<HTMLDivElement | null>(null)
const itemsContainerRef = ref<HTMLDivElement | null>(null)
const visibleItemsRef = ref<HTMLElement | null>(null)

if (props.domRef) {
  if (typeof props.domRef === 'function') {
    watch(listContainerRef, (val) => props.domRef(val), { immediate: true })
  } else {
    const externalRef = props.domRef
    watch(
      listContainerRef,
      (val) => {
        externalRef.value = val
      },
      { immediate: true }
    )
  }
}

// ─── 内部状态（精简干净版）──────────────────────────────────────────────────
const scrollState = reactive<ScrollState>({
  listHeight: undefined,
  scrollTop: 0,
  scrollLeft: 0,
  listWidth: 0,
})

const range = reactive<IndexRange>({
  verticalStartIndex: 0,
  verticalEndIndex: -1,
  horizontalStartIndex: 0,
  horizontalEndIndex: -1,
})

const itemHeightCache = new Map<string, number>()

// 粘底核心（保留你需要的所有功能）
let stickyBottom = false
const isAtBottom = ref(false)
let isProgrammaticScroll = false
let pendingBottomSync = false

// 高度补偿（防跳动）
let pendingDeltaCompensation = 0
let pendingDeltaApply = false

// ─── Fenwick 树 ───────────────────────────────────────────────────────────────
const keyToIndexMap = ref<Map<string, number>>(new Map())
const verticalTree = shallowRef<FenwickTree>(new FenwickTree(0, props.itemEstimatedSize))

watch(
  () => [props.items, props.getKey, props.itemEstimatedSize] as const,
  () => {
    const m = new Map<string, number>()
    props.items.forEach((item, i) => m.set(props.getKey(item), i))
    keyToIndexMap.value = m

    for (const key of itemHeightCache.keys()) {
      if (!m.has(key)) itemHeightCache.delete(key)
    }

    if (!props.virtual) {
      verticalTree.value = new FenwickTree(0, 0)
      return
    }
    const tree = new FenwickTree(props.items.length, props.itemEstimatedSize)
    itemHeightCache.forEach((h, key) => {
      const idx = m.get(key)
      if (idx !== undefined) tree.add(idx, h - props.itemEstimatedSize)
    })
    verticalTree.value = tree
  },
  { immediate: true, deep: false }
)

// ─── 计算属性 ─────────────────────────────────────────────────────────────────
const totalContentHeight = computed(() => (props.virtual ? verticalTree.value.sum() : 0))

const offsetTop = computed(() =>
  props.virtual ? verticalTree.value.sum(range.verticalStartIndex) : 0
)

const horizontalTree = computed(() => {
  if (!props.columns.length) return null
  const tree = new FenwickTree(props.columns.length, 0)
  props.columns.forEach((col, i) => tree.add(i, col.width))
  return tree
})

const getHorizontalOffset = (colIndex: number) =>
  horizontalTree.value ? horizontalTree.value.sum(colIndex) : 0

// ─── 可见范围计算（完美版：短列表全渲染 + 长列表不泛滥）────────────────────
function recomputeRange(afterUpdate?: () => void) {
  if (!props.virtual) return
  const container = listContainerRef.value
  if (!container) return

  const clientHeight = container.clientHeight
  if (!clientHeight) {
    afterUpdate?.()
    return
  }

  const scrollTop = container.scrollTop
  scrollState.listHeight = clientHeight
  scrollState.scrollTop = scrollTop

  const viewportTop = scrollTop - props.paddingTop
  const viewportBottom = viewportTop + clientHeight

  let start: number
  let end: number

  const visibleCount = props.itemEstimatedSize
    ? Math.ceil(clientHeight / props.itemEstimatedSize)
    : 0

  const isShortList = props.items.length <= visibleCount

  if (isShortList) {
    start = 0
    end = props.items.length - 1
  } else {
    start = verticalTree.value.getBound(viewportTop)
    end = verticalTree.value.getBound(viewportBottom)

    // 【修复】恢复安全缓冲区，快速滚动不跳
    const screenCount = Math.ceil(clientHeight / props.itemEstimatedSize)
    const overscan = Math.max(props.overscan, screenCount)

    start = Math.max(0, start - overscan)
    end = Math.min(props.items.length - 1, end + overscan)
  }

  if (props.items.length === 0) {
    start = 0
    end = -1
  }

  if (range.verticalStartIndex !== start || range.verticalEndIndex !== end) {
    range.verticalStartIndex = start
    range.verticalEndIndex = end
  }

  afterUpdate?.()
}
// ─── 粘底同步（精简版）────────────────────────────────────────────────────────
function scheduleBottomSync() {
  if (pendingBottomSync) return
  pendingBottomSync = true
  nextTick(() => {
    pendingBottomSync = false
    const c = listContainerRef.value
    if (stickyBottom && c) {
      void c.offsetHeight
      isProgrammaticScroll = true
      c.scrollTop = c.scrollHeight
      isProgrammaticScroll = false
      recomputeRange()
    }
  })
}

// ─── 滚动监听（极简稳定版）──────────────────────────────────────────────────
let lastScrollTop = 0
const handleScroll = (e: Event) => {
  if (isProgrammaticScroll) return
  const c = e.target as HTMLElement
  const nowScrollTop = c.scrollTop

  if (nowScrollTop < lastScrollTop) {
    stickyBottom = false
  }
  if (c.scrollHeight - c.scrollTop - c.clientHeight <= 2) {
    stickyBottom = true
  }

  lastScrollTop = nowScrollTop
  isAtBottom.value = stickyBottom
  recomputeRange()
  emit('scroll', e)
}

// ─── 容器尺寸变化 ─────────────────────────────────────────────────────────────
useResizeObserver(listContainerRef, (entries) => {
  for (const entry of entries) {
    const h = entry.target.clientHeight
    const w = entry.target.clientWidth
    if (h === scrollState.listHeight && w === scrollState.listWidth) return
    scrollState.listHeight = h
    scrollState.listWidth = w
    recomputeRange()
    if (stickyBottom) scheduleBottomSync()
    emit('resize', entry as ResizeObserverEntry)
  }
})

// ─── items 变化 ───────────────────────────────────────────────────────────────
watch(
  () => props.items,
  async () => {
    if (!props.virtual) return
    await nextTick()
    if (!scrollState.listHeight && listContainerRef.value) {
      scrollState.listHeight = listContainerRef.value.clientHeight
      scrollState.listWidth = listContainerRef.value.clientWidth
    }
    recomputeRange()
    if (stickyBottom) scheduleBottomSync()
  },
  { deep: false, flush: 'post' }
)

// ─── 生命周期 ─────────────────────────────────────────────────────────────────
onMounted(() => {
  const c = listContainerRef.value
  if (c) {
    scrollState.listHeight = c.clientHeight
    scrollState.listWidth = c.clientWidth
  }
  if (props.initStickyBottom) {
    stickyBottom = true
    isAtBottom.value = true
    scrollTo({ position: 'bottom', behavior: 'instant' })
  } else if (props.defaultScrollIndex !== undefined) {
    scrollTo({ index: props.defaultScrollIndex })
  } else if (props.defaultScrollKey !== undefined) {
    scrollTo({ key: props.defaultScrollKey })
  }
  if (props.items.length > 0) recomputeRange()
})

// ─── scrollTo（完全保留功能）────────────────────────────────────────────────
const scrollTo = (options: {
  left?: number
  top?: number
  index?: number
  key?: string
  position?: 'top' | 'bottom' | 'center'
  behavior?: ScrollBehavior
}) => {
  const container = listContainerRef.value
  if (!container || !props.virtual) return

  isProgrammaticScroll = true
  const behavior = options.behavior ?? 'auto'

  const finish = () => {
    nextTick(() => {
      recomputeRange()
      if (options.position === 'bottom') {
        container.scrollTop = container.scrollHeight
      }
      isProgrammaticScroll = false
    })
  }

  if (options.position === 'top') {
    container.scrollTo({ top: 0, behavior })
    finish()
    return
  }

  if (options.position === 'bottom') {
    stickyBottom = true
    isAtBottom.value = true
    container.scrollTop = container.scrollHeight
    finish()
    return
  }

  const resolveIdx = () => {
    if (options.index !== undefined)
      return Math.max(0, Math.min(options.index, props.items.length - 1))
    if (options.key !== undefined) return keyToIndexMap.value.get(options.key)
    return undefined
  }

  const idx = resolveIdx()
  if (idx !== undefined) {
    const itemTopOffset = verticalTree.value.sum(idx) + props.paddingTop
    let targetTop = itemTopOffset
    if (options.position === 'center') {
      const itemH = verticalTree.value.get(idx)
      targetTop = itemTopOffset - container.clientHeight / 2 + itemH / 2
    }
    container.scrollTo({ top: Math.max(0, targetTop), behavior })
  }
  finish()

  if (options.top !== undefined || options.left !== undefined) {
    container.scrollTo({ left: options.left, top: options.top, behavior })
    finish()
  }
}

// ─── 暴露方法 ─────────────────────────────────────────────────────────────────
const syncViewport = () => recomputeRange()

const getOffsetTopOfKey = (key: string) => {
  const idx = keyToIndexMap.value.get(key)
  if (idx === undefined) return undefined
  return verticalTree.value.sum(idx) + props.paddingTop
}

const isKeyVisible = (key: string): boolean => {
  const c = listContainerRef.value
  if (!c) return false
  const idx = keyToIndexMap.value.get(key)
  if (idx === undefined) return false
  const top = verticalTree.value.sum(idx) + props.paddingTop
  const h = verticalTree.value.get(idx)
  return top >= c.scrollTop && top + h <= c.scrollTop + c.clientHeight
}

// ─── 可见项 ───────────────────────────────────────────────────────────────────
const visibleItems = computed(() => {
  if (!props.virtual) return props.items
  if (range.verticalEndIndex < range.verticalStartIndex) return []
  const end = Math.min(range.verticalEndIndex, props.items.length - 1)
  if (range.verticalStartIndex > end) return []
  return props.items.slice(range.verticalStartIndex, end + 1)
})

// ─── item key / index ───────────────────────────────────────────────────────
const getItemKey = (item: any) => {
  const key = props.getKey(item)
  return props.applySessionIdToItemKey && props.sessionId ? `${props.sessionId}:${key}` : key
}

const getItemIndex = (item: any) => keyToIndexMap.value.get(props.getKey(item)) ?? -1

// ─── 多列渲染 ─────────────────────────────────────────────────────────────────
const getRenderedCols = (item: any): VNode[] | undefined => {
  if (!props.renderCol) return undefined
  const cols: VNode[] = []
  for (let i = range.horizontalStartIndex; i <= range.horizontalEndIndex; i++) {
    const vnode = props.renderCol({
      column: props.columns[i],
      left: getHorizontalOffset(i),
      item,
      key: i,
    })
    if (vnode) cols.push(vnode)
  }
  return cols
}

const getRenderedItemWithCols = (item: any): VNode[] | undefined => {
  if (!props.renderItemWithCols) return undefined
  const vnode = props.renderItemWithCols({
    item,
    index: getItemIndex(item),
    startColIndex: range.horizontalStartIndex,
    endColIndex: range.verticalEndIndex,
    columns: props.columns,
    getLeft: getHorizontalOffset,
  })
  return vnode ? [vnode] : undefined
}

// ─── 样式 ─────────────────────────────────────────────────────────────────────
const itemsContainerStyle = computed(
  (): Record<string, any> => ({
    position: 'relative',
    boxSizing: 'content-box',
    width: horizontalTree.value ? `${getHorizontalOffset(props.columns.length)}px` : undefined,
    paddingTop: props.paddingTop ? `${props.paddingTop}px` : undefined,
    paddingBottom: props.paddingBottom ? `${props.paddingBottom}px` : undefined,
    minHeight: totalContentHeight.value ? `${totalContentHeight.value}px` : undefined,
    ...props.itemsStyle,
  })
)

const visibleItemsStyle = computed(() => ({
  position: 'relative',
  transform: `translateY(${offsetTop.value}px)`,
  '--iie-virtual-list-ios-compensation-y': '0px',
}))

const extraOffset = computed(() => {
  const containerHeight = scrollState.listHeight || 0
  const contentHeight = totalContentHeight.value
  // 内容不足一屏 → 贴底
  if (contentHeight > 0 && containerHeight > contentHeight) {
    return Math.max(
      containerHeight - contentHeight - itemsFooterHeight.value - footerHeight.value,
      0
    )
  }
  return 0
})
// ─── 高度补偿（防跳动，修复版）───────────────────────────────────────────────
function applyPendingDeltaCompensation() {
  if (pendingDeltaApply) return
  pendingDeltaApply = true

  nextTick(() => {
    if (pendingDeltaCompensation !== 0 && listContainerRef.value && !stickyBottom) {
      const c = listContainerRef.value
      isProgrammaticScroll = true
      c.scrollTop += pendingDeltaCompensation
      isProgrammaticScroll = false
      recomputeRange()
    }
    pendingDeltaCompensation = 0
    pendingDeltaApply = false
  })
}

const registerItemResize = (key: string, element: HTMLElement) => {
  if (props.ignoreItemResize) return
  const idx = keyToIndexMap.value.get(key)
  if (idx === undefined) return

  const newHeight = element.offsetHeight
  const oldHeight = itemHeightCache.get(key) ?? props.itemEstimatedSize
  if (newHeight === oldHeight) return

  const delta = newHeight - oldHeight
  verticalTree.value.add(idx, delta)
  itemHeightCache.set(key, newHeight)
  triggerRef(verticalTree)

  if (itemsContainerRef.value) {
    itemsContainerRef.value.style.minHeight = `${totalContentHeight.value}px`
  }

  const c = listContainerRef.value
  if (!c) return

  if (stickyBottom) {
    scheduleBottomSync()
  } else {
    const itemTop = verticalTree.value.sum(idx) + props.paddingTop
    const itemHeight = verticalTree.value.get(idx)
    const itemBottom = itemTop + itemHeight

    // 【修复】只有完全在视口上方才补偿
    if (itemBottom < c.scrollTop) {
      pendingDeltaCompensation += delta
      applyPendingDeltaCompensation()
    }
  }

  emit('contentResize')
  recomputeRange()
}

useProvideSimilarPanelContext({
  registerItemResize,
  getHorizontalOffset,
  horizontalStartIndex: range.horizontalStartIndex,
  horizontalEndIndex: range.horizontalEndIndex,
  columns: props.columns,
  renderCol: props.renderCol,
  renderItemWithCols: props.renderItemWithCols,
})

defineExpose<VirtualListExpose>({
  scrollTo,
  syncViewport,
  getOffsetTopOfKey,
  isKeyVisible,
  isAtBottom: () => isAtBottom.value,
  getRootEle: () => listContainerRef.value,
})
</script>

<style scoped>
.iie-virtual-list {
  max-height: inherit;
  overflow-anchor: none;
  outline: none;
  min-width: 1px;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
}

.iie-virtual-list.iie-virtual-list--ios-compensation-enabled {
  overscroll-behavior: none;
}

.iie-virtual-list.iie-virtual-list--x-scrollable {
  overflow-x: auto;
}

.iie-virtual-list:not(.iie-virtual-list--show-scrollbar) {
  scrollbar-width: none;
}

.iie-virtual-list:not(.iie-virtual-list--show-scrollbar)::-webkit-scrollbar {
  width: 0;
  height: 0;
  display: none;
}

@media print {
  .iie-virtual-list.iie-virtual-list--printable {
    max-height: none !important;
    height: auto !important;
    overflow: visible !important;
  }
}
</style>
