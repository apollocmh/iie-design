<script setup>
import { Textarea, Label } from '@iie-design/ui'
</script>

# Textarea 文本域

多行文本输入组件。

## 基础用法

<div class="demo-container">
  <Textarea placeholder="请输入内容..." />
</div>

```vue
<template>
  <Textarea placeholder="请输入内容..." />
</template>
```

## 带标签

<div class="demo-container">
  <div class="grid w-full gap-1.5">
    <Label for="message">留言</Label>
    <Textarea id="message" placeholder="请输入您的留言..." />
  </div>
</div>

```vue
<template>
  <div class="grid w-full gap-1.5">
    <Label for="message">留言</Label>
    <Textarea id="message" placeholder="请输入您的留言..." />
  </div>
</template>
```

## 禁用状态

<div class="demo-container">
  <Textarea placeholder="禁用状态" disabled />
</div>

```vue
<template>
  <Textarea placeholder="禁用状态" disabled />
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string \| number` | - | 绑定值（v-model） |
| defaultValue | `string \| number` | - | 默认值 |
| disabled | `boolean` | `false` | 是否禁用 |
