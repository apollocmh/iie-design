<script setup>
import { Alert, AlertDescription, AlertTitle } from '@iie-design/ui'
</script>

# Alert 提示

用于展示重要的提示信息。

## 基础用法

<div class="demo-container space-y-4">
  <Alert>
    <AlertTitle>提示</AlertTitle>
    <AlertDescription>
      这是一条默认提示信息。
    </AlertDescription>
  </Alert>
  <Alert variant="destructive">
    <AlertTitle>错误</AlertTitle>
    <AlertDescription>
      操作失败，请稍后重试。
    </AlertDescription>
  </Alert>
</div>

```vue
<template>
  <Alert>
    <AlertTitle>提示</AlertTitle>
    <AlertDescription>这是一条默认提示信息。</AlertDescription>
  </Alert>
  <Alert variant="destructive">
    <AlertTitle>错误</AlertTitle>
    <AlertDescription>操作失败，请稍后重试。</AlertDescription>
  </Alert>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Alert | 提示根容器 |
| AlertTitle | 标题 |
| AlertDescription | 描述 |

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| variant | `'default' \| 'destructive'` | `'default'` | 样式变体 |
