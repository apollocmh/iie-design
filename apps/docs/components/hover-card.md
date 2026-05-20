<script setup>
import { HoverCard, HoverCardContent, HoverCardTrigger, Button } from '@iie-design/ui'
</script>

# HoverCard 悬浮卡片

鼠标悬停时显示的详细信息卡片。

## 基础用法

<div class="demo-container">
  <HoverCard>
    <HoverCardTrigger as-child>
      <Button variant="link">@iie-design</Button>
    </HoverCardTrigger>
    <HoverCardContent class="w-80">
      <div class="flex justify-between space-x-4">
        <div class="space-y-1">
          <h4 class="text-sm font-semibold">IIE Design</h4>
          <p class="text-sm text-muted-foreground">
            企业级 Vue 3 组件库，基于 shadcn-vue 和 reka-ui 构建。
          </p>
        </div>
      </div>
    </HoverCardContent>
  </HoverCard>
</div>

```vue
<template>
  <HoverCard>
    <HoverCardTrigger as-child>
      <Button variant="link">@iie-design</Button>
    </HoverCardTrigger>
    <HoverCardContent class="w-80">
      <div class="flex justify-between space-x-4">
        <div class="space-y-1">
          <h4 class="text-sm font-semibold">IIE Design</h4>
          <p class="text-sm text-muted-foreground">
            企业级 Vue 3 组件库。
          </p>
        </div>
      </div>
    </HoverCardContent>
  </HoverCard>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| HoverCard | 悬浮卡片根容器 |
| HoverCardTrigger | 触发器 |
| HoverCardContent | 卡片内容 |

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| openDelay | `number` | `700` | 显示延迟（毫秒） |
| closeDelay | `number` | `300` | 关闭延迟（毫秒） |
