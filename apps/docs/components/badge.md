<script setup>
import { Badge } from '@iie-design/ui'
</script>

# Badge 徽标

徽标组件，用于状态标记或分类标签。

## 基础用法

<div class="demo-container flex flex-wrap gap-4">
  <Badge>默认</Badge>
  <Badge variant="secondary">次要</Badge>
  <Badge variant="destructive">危险</Badge>
  <Badge variant="outline">轮廓</Badge>
</div>

```vue
<template>
  <Badge>默认</Badge>
  <Badge variant="secondary">次要</Badge>
  <Badge variant="destructive">危险</Badge>
  <Badge variant="outline">轮廓</Badge>
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| variant | `'default' \| 'secondary' \| 'destructive' \| 'outline'` | `'default'` | 徽标样式变体 |
