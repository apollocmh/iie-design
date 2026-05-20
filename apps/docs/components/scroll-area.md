<script setup>
import { ScrollArea, ScrollBar, Separator } from '@iie-design/ui'
</script>

# ScrollArea 滚动区域

自定义样式的滚动容器。

## 基础用法

<div class="demo-container">
  <ScrollArea class="h-72 w-48 rounded-md border">
    <div class="p-4">
      <h4 class="mb-4 text-sm font-medium leading-none">标签</h4>
      <template v-for="i in 20" :key="i">
        <div class="text-sm">
          标签 {{ i }}
        </div>
        <Separator class="my-2" />
      </template>
    </div>
  </ScrollArea>
</div>

```vue
<template>
  <ScrollArea class="h-72 w-48 rounded-md border">
    <div class="p-4">
      <h4 class="mb-4 text-sm font-medium leading-none">标签</h4>
      <template v-for="i in 20" :key="i">
        <div class="text-sm">标签 {{ i }}</div>
        <Separator class="my-2" />
      </template>
    </div>
  </ScrollArea>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| ScrollArea | 滚动区域根容器 |
| ScrollBar | 滚动条 |
