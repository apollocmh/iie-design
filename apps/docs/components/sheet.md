<script setup>
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, Button, Input, Label } from '@iie-design/ui'
</script>

# Sheet 抽屉

从屏幕边缘滑出的面板。

## 基础用法

<div class="demo-container">
  <Sheet>
    <SheetTrigger as-child>
      <Button variant="outline">打开抽屉</Button>
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>编辑资料</SheetTitle>
        <SheetDescription>
          修改您的个人信息，完成后点击保存。
        </SheetDescription>
      </SheetHeader>
      <div class="grid gap-4 py-4">
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">姓名</Label>
          <Input class="col-span-3" />
        </div>
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">邮箱</Label>
          <Input class="col-span-3" />
        </div>
      </div>
      <SheetFooter>
        <SheetClose as-child>
          <Button type="submit">保存</Button>
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</div>

```vue
<template>
  <Sheet>
    <SheetTrigger as-child>
      <Button variant="outline">打开抽屉</Button>
    </SheetTrigger>
    <SheetContent>
      <SheetHeader>
        <SheetTitle>编辑资料</SheetTitle>
        <SheetDescription>
          修改您的个人信息，完成后点击保存。
        </SheetDescription>
      </SheetHeader>
      <div class="grid gap-4 py-4">
        <div class="grid grid-cols-4 items-center gap-4">
          <Label class="text-right">姓名</Label>
          <Input class="col-span-3" />
        </div>
      </div>
      <SheetFooter>
        <SheetClose as-child>
          <Button type="submit">保存</Button>
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Sheet | 抽屉根容器 |
| SheetTrigger | 触发器 |
| SheetContent | 抽屉内容 |
| SheetHeader | 头部 |
| SheetTitle | 标题 |
| SheetDescription | 描述 |
| SheetFooter | 底部 |
| SheetClose | 关闭按钮 |

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| open | `boolean` | - | 是否打开（v-model） |
| side | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | 弹出方向 |
