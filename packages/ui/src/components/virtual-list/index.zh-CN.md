# VirtualList 虚拟列表

高性能虚拟滚动组件，基于 FenwickTree（树状数组）实现 O(log n) 的高度查找，支持动态高度、多列布局、底部吸附等特性。

## 引入

```ts
import { VirtualList, VirtualListItem } from '@iie-design/ui'
import type { VirtualListProps, VirtualListExpose } from '@iie-design/ui'
```

## 基础用法

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VirtualList, VirtualListItem } from '@iie-design/ui'

const items = ref(Array.from({ length: 10000 }, (_, i) => ({ id: i, text: `Item ${i}` })))
const getKey = (item: any) => String(item.id)
</script>

<template>
  <VirtualList :items="items" :get-key="getKey" style="height: 400px">
    <template #default="{ item, index }">
      <div class="p-2 border-b">{{ index }} - {{ item.text }}</div>
    </template>
  </VirtualList>
</template>
```

## 动态高度

默认使用 `itemEstimatedSize` 预估高度。设置 `item-resizable` 启用 ResizeObserver 自动测量真实高度。

```vue
<template>
  <VirtualList
    :items="items"
    :get-key="getKey"
    :item-estimated-size="60"
    :item-resizable="true"
    style="height: 400px"
  >
    <template #default="{ item }">
      <div class="p-3">{{ item.content }}</div>
    </template>
  </VirtualList>
</template>
```

## 底部吸附

设置 `init-sticky-bottom` 初始化时自动吸附到底部，常用于聊天消息列表。

```vue
<template>
  <VirtualList
    :items="messages"
    :get-key="getKey"
    :init-sticky-bottom="true"
    style="height: 500px"
  >
    <template #default="{ item }">
      <ChatMessage :message="item" />
    </template>
  </VirtualList>
</template>
```

## 多列布局

通过 `columns` 和 `renderCol` 实现水平多列虚拟滚动。

```vue
<script setup lang="ts">
const columns = [
  { width: 100 },
  { width: 200 },
  { width: 150 },
]
</script>

<template>
  <VirtualList
    :items="items"
    :get-key="getKey"
    :columns="columns"
    :render-col="({ column, item, left }) => h('div', { style: { left: left + 'px', width: column.width + 'px' } }, item.name)"
    style="height: 400px"
  />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `items` | `any[]` | `[]` | 列表数据源 |
| `getKey` | `(item: any) => string` | **必填** | 从列表项获取唯一标识 key |
| `virtual` | `boolean` | `true` | 是否启用虚拟滚动 |
| `overscan` | `number` | `8` | 可见区域上下额外渲染的缓冲项数量 |
| `itemEstimatedSize` | `number` | `50` | 列表项预估高度（px），用于初始布局 |
| `itemMinSize` | `number` | `0` | 列表项最小高度（px），用于计算缓冲区 |
| `itemResizable` | `boolean` | `false` | 是否启用 ResizeObserver 自动测量高度 |
| `columns` | `Column[]` | `[]` | 列配置，用于多列水平滚动 |
| `renderCol` | `(params) => VNode` | - | 渲染单个列的函数（多列模式） |
| `renderItemWithCols` | `(params) => VNode` | - | 渲染整行的函数（多列模式） |
| `initStickyBottom` | `boolean` | `false` | 初始化时自动吸附底部 |
| `catchWheel` | `boolean` | `true` | 是否阻止 wheel 事件冒泡 |
| `showScrollbar` | `boolean` | `false` | 是否显示滚动条 |
| `printable` | `boolean` | `false` | 打印模式，禁用虚拟滚动显示全部内容 |
| `sessionId` | `string` | - | 会话标识，增强 item key 唯一性 |
| `applySessionIdToItemKey` | `boolean` | `false` | 是否将 sessionId 附加到 item key |
| `defaultScrollKey` | `string` | - | 默认滚动到的项的 key |
| `defaultScrollIndex` | `number` | - | 默认滚动到的项的索引 |
| `paddingTop` | `number` | `0` | 内容区域顶部内边距（px） |
| `paddingBottom` | `number` | `0` | 内容区域底部内边距（px） |
| `ItemComponent` | `Component` | - | 自定义列表项组件 |
| `empty` | `VNode \| string` | - | 空列表占位内容 |
| `header` | `VNode \| string` | - | 头部内容 |
| `footer` | `VNode \| string` | - | 底部内容 |
| `className` | `string` | - | 根节点自定义 class |
| `style` | `Record<string, any>` | - | 根节点内联样式 |
| `itemsClassName` | `string` | - | 滚动内容区域自定义 class |
| `itemsStyle` | `Record<string, any>` | - | 滚动内容区域样式 |
| `visibleItemsTag` | `string` | `'div'` | 可见项容器的标签名 |
| `visibleItemsProps` | `Record<string, any>` | - | 透传给可见项容器的属性 |
| `ignoreItemResize` | `boolean` | `false` | 是否忽略列表项尺寸变化 |
| `keyboardPageBottomOcclusion` | `number` | `0` | 键盘翻页时底部遮挡偏移量（px） |

## Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| `scroll` | `(e: Event)` | 滚动事件回调 |
| `wheel` | `(e: WheelEvent)` | 鼠标滚轮事件回调（catchWheel 为 false 时触发） |
| `resize` | `(entry: ResizeObserverEntry)` | 容器尺寸变化回调 |
| `contentResize` | `()` | 内容尺寸变化回调 |
| `renderAnomaly` | `(info: any)` | 渲染异常回调 |

## Slots

| 插槽名 | 作用域 | 说明 |
|--------|--------|------|
| `default` | `{ item, index }` | 列表项内容 |
| `empty` | - | 空列表占位 |
| `header` | - | 列表头部 |
| `footer` | - | 列表底部 |

## Expose 方法

通过 `ref` 获取组件实例后可调用：

```ts
const listRef = ref<VirtualListExpose>()

// 滚动到指定位置
listRef.value?.scrollTo({ index: 100, behavior: 'smooth' })
listRef.value?.scrollTo({ key: 'msg-123', position: 'center' })
listRef.value?.scrollTo({ position: 'bottom' })

// 强制同步视口
listRef.value?.syncViewport()

// 获取某项的顶部偏移量
const top = listRef.value?.getOffsetTopOfKey('msg-123')

// 判断某项是否在视口内可见
const visible = listRef.value?.isKeyVisible('msg-123')

// 判断是否在底部
const atBottom = listRef.value?.isAtBottom()

// 获取根 DOM 元素
const el = listRef.value?.getRootEle()
```

| 方法 | 参数 | 返回值 | 说明 |
|------|------|--------|------|
| `scrollTo` | `{ top?, left?, index?, key?, position?, behavior?, debounce? }` | `void` | 滚动到指定位置 |
| `syncViewport` | - | `void` | 强制重新计算视口范围 |
| `getOffsetTopOfKey` | `key: string` | `number \| undefined` | 获取项的顶部偏移量 |
| `isKeyVisible` | `key: string` | `boolean` | 判断项是否可见 |
| `isAtBottom` | - | `boolean` | 判断是否在底部 |
| `getRootEle` | - | `HTMLDivElement \| null` | 获取根 DOM 元素 |

## scrollTo 参数

| 参数 | 类型 | 说明 |
|------|------|------|
| `top` | `number` | 滚动到指定垂直像素位置 |
| `left` | `number` | 滚动到指定水平像素位置 |
| `index` | `number` | 滚动到指定索引的项 |
| `key` | `string` | 滚动到指定 key 的项 |
| `position` | `'top' \| 'bottom' \| 'center'` | 滚动到列表的顶部/底部/居中 |
| `behavior` | `ScrollBehavior` | 滚动行为（`'smooth'` 或 `'instant'`） |
| `debounce` | `boolean` | 是否防抖 |

## Context API

通过 provide/inject 在子组件中访问虚拟列表上下文：

```ts
import { useVirtualListContext } from '@iie-design/ui'

// 在 VirtualList 的子组件中使用
const ctx = useVirtualListContext()
```

| 属性/方法 | 类型 | 说明 |
|-----------|------|------|
| `registerItemResize` | `(key, element, isFirst) => void` | 注册列表项尺寸变化 |
| `getHorizontalOffset` | `(colIndex: number) => number` | 获取列的水平偏移量 |
| `horizontalStartIndex` | `number` | 水平可见范围起始索引 |
| `horizontalEndIndex` | `number` | 水平可见范围结束索引 |
| `columns` | `Column[]` | 列配置 |

## 实现原理

- **FenwickTree（树状数组）**：O(log n) 前缀和查询，快速定位滚动位置对应的列表项索引
- **ResizeObserver**：监听每个列表项的真实高度变化，动态更新高度缓存
- **反跳补偿**：列表项高度变化时，通过偏移补偿避免滚动位置跳动
- **底部吸附**：智能检测用户是否在底部，新内容插入时自动滚动
