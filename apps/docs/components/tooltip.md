<script setup>
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Button } from '@iie-design/ui'
</script>

# Tooltip 提示框

鼠标悬停时显示的提示信息。

## 基础用法

<div class="demo-container">
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline">悬停查看</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>这是一条提示信息</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
</div>

```vue
<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child>
        <Button variant="outline">悬停查看</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>这是一条提示信息</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| TooltipProvider | 提供全局配置 |
| Tooltip | 提示框根容器 |
| TooltipTrigger | 触发器 |
| TooltipContent | 提示内容 |

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| delayDuration | `number` | `400` | 显示延迟（毫秒） |
