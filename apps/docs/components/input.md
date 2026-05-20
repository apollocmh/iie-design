<script setup>
import { Input } from '@iie-design/ui'
import { ref } from 'vue'

const value = ref('')
</script>

# Input 输入框

文本输入框组件，支持 v-model 双向绑定。

## 基础用法

<div class="demo-container">
  <Input placeholder="请输入内容..." />
</div>

```vue
<template>
  <Input placeholder="请输入内容..." />
</template>
```

## 双向绑定

<div class="demo-container space-y-2">
  <Input v-model="value" placeholder="输入内容..." />
  <p class="text-sm text-muted-foreground">输入的值: {{ value }}</p>
</div>

```vue
<script setup>
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <Input v-model="value" placeholder="输入内容..." />
  <p>输入的值: {{ value }}</p>
</template>
```

## 禁用状态

<div class="demo-container">
  <Input disabled placeholder="禁用状态" />
</div>

```vue
<template>
  <Input disabled placeholder="禁用状态" />
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `string \| number` | - | 输入框的值（v-model） |
| type | `string` | `'text'` | 输入框类型 |
| placeholder | `string` | - | 占位符文本 |
| disabled | `boolean` | `false` | 是否禁用 |
| readonly | `boolean` | `false` | 是否只读 |
