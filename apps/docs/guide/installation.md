# 安装

## 使用 pnpm（推荐）

```bash
pnpm add @iie-design/ui
```

## 导入组件

```vue
<script setup lang="ts">
import { Button, Input, Card } from '@iie-design/ui'
</script>

<template>
  <Button>点击我</Button>
  <Input placeholder="请输入..." />
  <Card>内容</Card>
</template>
```

## 导入样式

在主 CSS 文件中：

```css
@import "tailwindcss";
@import "@iie-design/tokens";
```

## 使用 Hooks

```vue
<script setup lang="ts">
import { useTheme, useBreakpoint } from '@iie-design/ui'

const { isDark, setTheme } = useTheme()
const { md, lg } = useBreakpoint()
</script>
```
