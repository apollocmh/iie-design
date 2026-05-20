<script setup>
import { Separator } from '@iie-design/ui'
</script>

# Separator 分隔线

用于分隔内容的水平或垂直线。

## 基础用法

<div class="demo-container">
  <div>
    <div class="text-sm font-medium">IIE Design</div>
    <div class="text-sm text-muted-foreground">企业级 Vue 3 组件库</div>
  </div>
  <Separator class="my-4" />
  <div class="flex h-5 items-center space-x-4 text-sm">
    <span>指南</span>
    <Separator orientation="vertical" />
    <span>组件</span>
    <Separator orientation="vertical" />
    <span>主题</span>
  </div>
</div>

```vue
<template>
  <div>
    <div class="text-sm font-medium">IIE Design</div>
    <div class="text-sm text-muted-foreground">企业级 Vue 3 组件库</div>
  </div>
  <Separator class="my-4" />
  <div class="flex h-5 items-center space-x-4 text-sm">
    <span>指南</span>
    <Separator orientation="vertical" />
    <span>组件</span>
    <Separator orientation="vertical" />
    <span>主题</span>
  </div>
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| orientation | `'horizontal' \| 'vertical'` | `'horizontal'` | 分隔线方向 |
| decorative | `boolean` | `true` | 是否为装饰性（无障碍） |
