<script setup>
import { Progress } from '@iie-design/ui'
import { ref, onMounted } from 'vue'

const progress = ref(0)
onMounted(() => {
  const timer = setTimeout(() => { progress.value = 66 }, 500)
  return () => clearTimeout(timer)
})
</script>

# Progress 进度条

用于展示操作进度。

## 基础用法

<div class="demo-container">
  <Progress :model-value="33" class="w-[60%]" />
</div>

```vue
<template>
  <Progress :model-value="33" class="w-[60%]" />
</template>
```

## 动态进度

<div class="demo-container">
  <Progress :model-value="progress" class="w-[60%]" />
  <p class="text-sm text-muted-foreground mt-2">当前进度: {{ progress }}%</p>
</div>

```vue
<script setup>
import { ref, onMounted } from 'vue'

const progress = ref(0)
onMounted(() => {
  setTimeout(() => { progress.value = 66 }, 500)
})
</script>

<template>
  <Progress :model-value="progress" class="w-[60%]" />
</template>
```

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| modelValue | `number` | - | 进度值（0-100） |
