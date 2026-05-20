<script setup>
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, Button } from '@iie-design/ui'
</script>

# AlertDialog 确认框

需要用户确认的模态对话框。

## 基础用法

<div class="demo-container">
  <AlertDialog>
    <AlertDialogTrigger as-child>
      <Button variant="destructive">删除账户</Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>确定要删除吗？</AlertDialogTitle>
        <AlertDialogDescription>
          此操作不可撤销，删除后数据将无法恢复。
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>取消</AlertDialogCancel>
        <AlertDialogAction>确认删除</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</div>

```vue
<template>
  <AlertDialog>
    <AlertDialogTrigger as-child>
      <Button variant="destructive">删除账户</Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>确定要删除吗？</AlertDialogTitle>
        <AlertDialogDescription>
          此操作不可撤销，删除后数据将无法恢复。
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>取消</AlertDialogCancel>
        <AlertDialogAction>确认删除</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| AlertDialog | 确认框根容器 |
| AlertDialogTrigger | 触发器 |
| AlertDialogContent | 内容 |
| AlertDialogHeader | 头部 |
| AlertDialogTitle | 标题 |
| AlertDialogDescription | 描述 |
| AlertDialogFooter | 底部 |
| AlertDialogAction | 确认按钮 |
| AlertDialogCancel | 取消按钮 |
