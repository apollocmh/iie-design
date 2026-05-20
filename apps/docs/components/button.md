<script setup>
import { Button } from '@iie-design/ui'
import { ref } from 'vue'

const loading = ref(false)
function handleClick() {
  loading.value = true
  setTimeout(() => loading.value = false, 2000)
}
</script>

# Button 按钮

按钮组件，支持多种样式变体和加载状态。

## 基础用法

<div class="demo-container">
  <Button>默认按钮</Button>
</div>

```vue
<template>
  <Button>默认按钮</Button>
</template>
```

## 变体

<div class="demo-container flex flex-wrap gap-4">
  <Button variant="default">默认</Button>
  <Button variant="secondary">次要</Button>
  <Button variant="destructive">危险</Button>
  <Button variant="outline">轮廓</Button>
  <Button variant="ghost">幽灵</Button>
  <Button variant="link">链接</Button>
</div>

```vue
<template>
  <Button variant="default">默认</Button>
  <Button variant="secondary">次要</Button>
  <Button variant="destructive">危险</Button>
  <Button variant="outline">轮廓</Button>
  <Button variant="ghost">幽灵</Button>
  <Button variant="link">链接</Button>
</template>
```

## 尺寸

<div class="demo-container flex flex-wrap items-center gap-4">
  <Button size="sm">小号</Button>
  <Button size="default">默认</Button>
  <Button size="lg">大号</Button>
</div>

```vue
<template>
  <Button size="sm">小号</Button>
  <Button size="default">默认</Button>
  <Button size="lg">大号</Button>
</template>
```

## 加载状态

<div class="demo-container">
  <Button :loading="loading" @click="handleClick">
    {{ loading ? '加载中...' : '点击加载' }}
  </Button>
</div>

```vue
<script setup>
import { ref } from 'vue'

const loading = ref(false)
function handleClick() {
  loading.value = true
  setTimeout(() => loading.value = false, 2000)
}
</script>

<template>
  <Button :loading="loading" @click="handleClick">
    {{ loading ? '加载中...' : '点击加载' }}
  </Button>
</template>
```

## 禁用状态

<div class="demo-container flex flex-wrap gap-4">
  <Button disabled>禁用</Button>
  <Button variant="outline" disabled>禁用轮廓</Button>
</div>

```vue
<template>
  <Button disabled>禁用</Button>
  <Button variant="outline" disabled>禁用轮廓</Button>
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| variant | `'default' \| 'secondary' \| 'destructive' \| 'outline' \| 'ghost' \| 'link'` | `'default'` | 按钮样式变体 |
| size | `'default' \| 'sm' \| 'lg' \| 'icon'` | `'default'` | 按钮尺寸 |
| loading | `boolean` | `false` | 是否显示加载状态 |
| disabled | `boolean` | `false` | 是否禁用 |
