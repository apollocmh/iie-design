<!-- VirtualListItem.vue -->
<template>
  <div :ref="setRef" :style="style" :data-virtual-list-item-key="index">
    <slot
      :item="item"
      :index="index"
      :renderedCols="renderedCols"
      :renderedItemWithCols="renderedItemWithCols"
    />
  </div>
</template>

<script setup lang="ts">
import { useResizeObserver } from '@vueuse/core'
import { useVirtualListContext } from './context'
import { ref, type VNode } from 'vue'

const props = defineProps<{
  item: any
  index: number
  itemKey: string       // 用于标识 item 的唯一键，用于高度缓存
  style?: Record<string, any>
  renderedCols?: VNode[]
  renderedItemWithCols?: VNode[]
}>()

const {registerItemResize} = useVirtualListContext()

const itemRef = ref<HTMLElement | null>(null)
let isFirst = true

const setRef = (el: any) => {
  itemRef.value = el
}

// 监听元素尺寸变化，通知父组件更新高度缓存
useResizeObserver(itemRef, () => {
  if (itemRef.value) {
    registerItemResize(props.itemKey, itemRef.value, isFirst)
    isFirst = false
  }
})
</script>
