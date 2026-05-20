# 组件

IIE Design 提供了一套完整的 UI 组件，基于 shadcn-vue 和 reka-ui 构建。

## 基础组件

| 组件 | 描述 |
|------|------|
| [Button 按钮](/components/button) | 按钮组件，支持多种样式和加载状态 |
| [Input 输入框](/components/input) | 文本输入框，支持 v-model |
| [Textarea 文本域](/components/textarea) | 多行文本输入 |
| [Checkbox 复选框](/components/checkbox) | 复选框组件 |
| [Select 选择器](/components/select) | 下拉选择器 |
| [Badge 徽标](/components/badge) | 徽标组件，用于状态标记 |

## 布局组件

| 组件 | 描述 |
|------|------|
| [Card 卡片](/components/card) | 卡片容器，用于内容分组 |
| [Separator 分隔线](/components/separator) | 水平或垂直分隔线 |
| [Tabs 标签页](/components/tabs) | 标签页切换组件 |
| [Accordion 折叠面板](/components/accordion) | 可展开/折叠的内容面板 |

## 反馈组件

| 组件 | 描述 |
|------|------|
| [Dialog 对话框](/components/dialog) | 模态对话框组件 |
| [Alert 提示](/components/alert) | 提示信息组件 |
| [AlertDialog 确认框](/components/alert-dialog) | 需要用户确认的对话框 |
| [Skeleton 骨架屏](/components/skeleton) | 内容加载占位符 |
| [Progress 进度条](/components/progress) | 进度展示组件 |

## 数据展示

| 组件 | 描述 |
|------|------|
| [Avatar 头像](/components/avatar) | 头像组件，支持图片和回退文字 |
| [Tooltip 提示框](/components/tooltip) | 鼠标悬停提示 |
| [HoverCard 悬浮卡片](/components/hover-card) | 悬停显示的详细卡片 |
| [ScrollArea 滚动区域](/components/scroll-area) | 自定义滚动容器 |

## 导航组件

| 组件 | 描述 |
|------|------|
| [DropdownMenu 下拉菜单](/components/dropdown-menu) | 点击触发的下拉菜单 |
| [Menubar 菜单栏](/components/menubar) | 水平菜单栏 |
| [NavigationMenu 导航菜单](/components/navigation-menu) | 网站主导航菜单 |
| [Sheet 抽屉](/components/sheet) | 从边缘滑出的面板 |

## 基本用法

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
