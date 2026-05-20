# @iie-design/ui

企业级 Vue 3 UI 组件库，基于 Tailwind CSS v4 + reka-ui 构建。

## 安装

```bash
pnpm add @iie-design/ui
```

## 组件

### VirtualList 虚拟列表

高性能虚拟滚动组件，基于 FenwickTree（树状数组）实现 O(log n) 高度查找，支持动态高度、多列布局、底部吸附。

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { VirtualList } from '@iie-design/ui'

const items = ref(Array.from({ length: 10000 }, (_, i) => ({ id: i, text: `Item ${i}` })))
const getKey = (item: any) => String(item.id)
</script>

<template>
  <VirtualList :items="items" :get-key="getKey" :item-resizable="true" style="height: 400px">
    <template #default="{ item, index }">
      <div class="p-2 border-b">{{ index }} - {{ item.text }}</div>
    </template>
  </VirtualList>
</template>
```

#### 核心特性

- **FenwickTree** — O(log n) 前缀和查询，快速定位滚动位置
- **动态高度** — ResizeObserver 自动测量真实高度
- **底部吸附** — 聊天场景自动吸附到底部
- **多列布局** — 支持水平多列虚拟滚动
- **反跳补偿** — 高度变化时避免滚动跳动

#### 导入

```ts
import { VirtualList, VirtualListItem } from '@iie-design/ui'
import type { VirtualListProps, VirtualListExpose } from '@iie-design/ui'
```

#### 主要 Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `items` | `any[]` | `[]` | 列表数据源 |
| `getKey` | `(item: any) => string` | **必填** | 获取唯一标识 key |
| `itemEstimatedSize` | `number` | `50` | 预估高度（px） |
| `itemResizable` | `boolean` | `false` | 启用 ResizeObserver |
| `initStickyBottom` | `boolean` | `false` | 初始化吸附底部 |
| `overscan` | `number` | `8` | 缓冲项数量 |
| `columns` | `Column[]` | `[]` | 多列配置 |

#### Expose 方法

```ts
const listRef = ref<VirtualListExpose>()

listRef.value?.scrollTo({ index: 100, behavior: 'smooth' })
listRef.value?.scrollTo({ key: 'msg-123', position: 'center' })
listRef.value?.syncViewport()
listRef.value?.isKeyVisible('msg-123')
listRef.value?.isAtBottom()
```

详见 [llms.txt](./llms.txt) 完整 API 文档。

## 样式导入

```css
@import "tailwindcss";
@import "@iie-design/ui/styles";
```
