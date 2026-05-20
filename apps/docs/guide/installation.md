# 安装

## 使用 pnpm（推荐）

```bash
pnpm add @iie-design/ui
```

## 导入组件

```vue
<script setup lang="ts">
import { VirtualList } from '@iie-design/ui'
</script>

<template>
  <VirtualList :items="items" :get-key="getKey" style="height: 400px">
    <template #default="{ item }">
      <div>{{ item.name }}</div>
    </template>
  </VirtualList>
</template>
```

## 导入样式

在主 CSS 文件中：

```css
@import "tailwindcss";
@import "@iie-design/ui/styles";
```

## 使用 HTTP 客户端

```bash
pnpm add @iie-design/request
```

```ts
import { HttpService } from '@iie-design/request'

const http = new HttpService({
  baseURL: '/api',
  getToken: () => localStorage.getItem('token'),
})

const user = await http.get('/user/profile')
```
