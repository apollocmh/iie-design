<script setup>
import { Checkbox, Label } from '@iie-design/ui'
import { ref } from 'vue'

const checked = ref(false)
</script>

# Checkbox 复选框

复选框组件。

## 基础用法

<div class="demo-container">
  <div class="flex items-center space-x-2">
    <Checkbox id="terms" />
    <Label for="terms">同意服务条款</Label>
  </div>
</div>

```vue
<template>
  <div class="flex items-center space-x-2">
    <Checkbox id="terms" />
    <Label for="terms">同意服务条款</Label>
  </div>
</template>
```

## 带绑定

<div class="demo-container">
  <div class="flex items-center space-x-2">
    <Checkbox id="demo" v-model:checked="checked" />
    <Label for="demo">{{ checked ? '已选中' : '未选中' }}</Label>
  </div>
</div>

```vue
<script setup>
import { ref } from 'vue'

const checked = ref(false)
</script>

<template>
  <div class="flex items-center space-x-2">
    <Checkbox id="demo" v-model:checked="checked" />
    <Label for="demo">{{ checked ? '已选中' : '未选中' }}</Label>
  </div>
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| checked | `boolean` | `false` | 是否选中（v-model） |
| disabled | `boolean` | `false` | 是否禁用 |
