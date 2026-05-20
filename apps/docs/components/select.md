<script setup>
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@iie-design/ui'
</script>

# Select 选择器

下拉选择器组件。

## 基础用法

<div class="demo-container">
  <Select>
    <SelectTrigger class="w-[180px]">
      <SelectValue placeholder="选择一个水果" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>水果</SelectLabel>
        <SelectItem value="apple">苹果</SelectItem>
        <SelectItem value="banana">香蕉</SelectItem>
        <SelectItem value="blueberry">蓝莓</SelectItem>
        <SelectItem value="grapes">葡萄</SelectItem>
        <SelectItem value="pineapple">菠萝</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>

```vue
<template>
  <Select>
    <SelectTrigger class="w-[180px]">
      <SelectValue placeholder="选择一个水果" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>水果</SelectLabel>
        <SelectItem value="apple">苹果</SelectItem>
        <SelectItem value="banana">香蕉</SelectItem>
        <SelectItem value="blueberry">蓝莓</SelectItem>
        <SelectItem value="grapes">葡萄</SelectItem>
        <SelectItem value="pineapple">菠萝</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Select | 选择器根容器 |
| SelectTrigger | 触发器 |
| SelectValue | 显示选中值 |
| SelectContent | 下拉内容 |
| SelectGroup | 选项分组 |
| SelectLabel | 分组标签 |
| SelectItem | 选项项 |
