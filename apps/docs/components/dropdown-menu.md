<script setup>
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, Button } from '@iie-design/ui'
</script>

# DropdownMenu 下拉菜单

点击触发的下拉菜单。

## 基础用法

<div class="demo-container">
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline">打开菜单</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56">
      <DropdownMenuLabel>操作</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem>编辑</DropdownMenuItem>
      <DropdownMenuItem>复制</DropdownMenuItem>
      <DropdownMenuItem>收藏</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem class="text-destructive">删除</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</div>

```vue
<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline">打开菜单</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56">
      <DropdownMenuLabel>操作</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem>编辑</DropdownMenuItem>
      <DropdownMenuItem>复制</DropdownMenuItem>
      <DropdownMenuItem>收藏</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem class="text-destructive">删除</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| DropdownMenu | 下拉菜单根容器 |
| DropdownMenuTrigger | 触发器 |
| DropdownMenuContent | 菜单内容 |
| DropdownMenuItem | 菜单项 |
| DropdownMenuLabel | 标签 |
| DropdownMenuSeparator | 分隔线 |
| DropdownMenuGroup | 分组 |
| DropdownMenuCheckboxItem | 复选项 |
| DropdownMenuRadioGroup | 单选组 |
| DropdownMenuRadioItem | 单选项 |
| DropdownMenuSub | 子菜单 |
| DropdownMenuSubTrigger | 子菜单触发器 |
| DropdownMenuSubContent | 子菜单内容 |
| DropdownMenuShortcut | 快捷键提示 |
