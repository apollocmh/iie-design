<script setup>
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Button, Input, Label } from '@iie-design/ui'
</script>

# Dialog 对话框

模态对话框组件。

## 基础用法

<div class="demo-container">
  <Dialog>
    <DialogTrigger as-child>
      <Button variant="outline">打开对话框</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>确认操作</DialogTitle>
        <DialogDescription>
          此操作不可撤销，请确认是否继续。
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline">取消</Button>
        <Button>确认</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</div>

```vue
<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button variant="outline">打开对话框</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>确认操作</DialogTitle>
        <DialogDescription>
          此操作不可撤销，请确认是否继续。
        </DialogDescription>
      </DialogHeader>
      <DialogFooter>
        <Button variant="outline">取消</Button>
        <Button>确认</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

## 表单对话框

<div class="demo-container">
  <Dialog>
    <DialogTrigger as-child>
      <Button>编辑资料</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>编辑资料</DialogTitle>
        <DialogDescription>
          修改您的个人信息，完成后点击保存。
        </DialogDescription>
      </DialogHeader>
      <div class="grid gap-4 py-4">
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">姓名</Label>
          <Input class="col-span-3" placeholder="请输入姓名" />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">邮箱</Label>
          <Input class="col-span-3" placeholder="请输入邮箱" />
        </div>
      </div>
      <DialogFooter>
        <Button type="submit">保存</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</div>

```vue
<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button>编辑资料</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>编辑资料</DialogTitle>
        <DialogDescription>修改您的个人信息，完成后点击保存。</DialogDescription>
      </DialogHeader>
      <div class="grid gap-4 py-4">
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">姓名</Label>
          <Input class="col-span-3" placeholder="请输入姓名" />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">邮箱</Label>
          <Input class="col-span-3" placeholder="请输入邮箱" />
        </div>
      </div>
      <DialogFooter>
        <Button type="submit">保存</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Dialog | 对话框根容器 |
| DialogTrigger | 触发器 |
| DialogContent | 对话框内容 |
| DialogHeader | 头部区域 |
| DialogTitle | 标题 |
| DialogDescription | 描述 |
| DialogFooter | 底部区域 |
| DialogClose | 关闭按钮 |

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| open | `boolean` | - | 是否打开（v-model） |
| modal | `boolean` | `true` | 是否模态 |
