<script setup>
import { Avatar, AvatarFallback, AvatarImage } from '@iie-design/ui'
</script>

# Avatar 头像

头像组件，支持图片和回退文字。

## 基础用法

<div class="demo-container flex gap-4">
  <Avatar>
    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
    <AvatarFallback>CN</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>JD</AvatarFallback>
  </Avatar>
</div>

```vue
<template>
  <Avatar>
    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
    <AvatarFallback>CN</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>JD</AvatarFallback>
  </Avatar>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Avatar | 头像根容器 |
| AvatarImage | 头像图片 |
| AvatarFallback | 图片加载失败时的回退内容 |
