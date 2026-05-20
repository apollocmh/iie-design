<script setup>
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@iie-design/ui'
</script>

# Accordion 折叠面板

可展开/折叠的内容面板。

## 基础用法

<div class="demo-container">
  <Accordion type="single" collapsible class="w-full">
    <AccordionItem value="item-1">
      <AccordionTrigger>什么是 IIE Design？</AccordionTrigger>
      <AccordionContent>
        IIE Design 是一个基于 Vue 3 的企业级组件库，提供丰富的 UI 组件和设计系统。
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>支持哪些框架？</AccordionTrigger>
      <AccordionContent>
        目前仅支持 Vue 3，基于 reka-ui 无状态原语构建。
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-3">
      <AccordionTrigger>如何开始使用？</AccordionTrigger>
      <AccordionContent>
        通过 pnpm add @iie-design/ui 安装，然后在项目中导入即可使用。
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</div>

```vue
<template>
  <Accordion type="single" collapsible class="w-full">
    <AccordionItem value="item-1">
      <AccordionTrigger>什么是 IIE Design？</AccordionTrigger>
      <AccordionContent>
        IIE Design 是一个基于 Vue 3 的企业级组件库。
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>支持哪些框架？</AccordionTrigger>
      <AccordionContent>
        目前仅支持 Vue 3。
      </AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

## 多选模式

<div class="demo-container">
  <Accordion type="multiple" class="w-full">
    <AccordionItem value="a">
      <AccordionTrigger>功能一</AccordionTrigger>
      <AccordionContent>功能一的详细描述。</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>功能二</AccordionTrigger>
      <AccordionContent>功能二的详细描述。</AccordionContent>
    </AccordionItem>
  </Accordion>
</div>

```vue
<template>
  <Accordion type="multiple" class="w-full">
    <AccordionItem value="a">
      <AccordionTrigger>功能一</AccordionTrigger>
      <AccordionContent>功能一的详细描述。</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>功能二</AccordionTrigger>
      <AccordionContent>功能二的详细描述。</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Accordion | 折叠面板根容器 |
| AccordionItem | 面板项 |
| AccordionTrigger | 触发器 |
| AccordionContent | 折叠内容 |

## 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| type | `'single' \| 'multiple'` | - | 展开模式 |
| collapsible | `boolean` | `false` | 单选模式下是否可全部折叠 |
| defaultValue | `string \| string[]` | - | 默认展开项 |
