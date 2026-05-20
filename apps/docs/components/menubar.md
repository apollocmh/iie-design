<script setup>
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@iie-design/ui'
</script>

# Menubar 菜单栏

水平排列的菜单栏，类似桌面应用的菜单。

## 基础用法

<div class="demo-container">
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>文件</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>新建</MenubarItem>
        <MenubarItem>打开 <MenubarShortcut>Ctrl+O</MenubarShortcut></MenubarItem>
        <MenubarSeparator />
        <MenubarItem>保存 <MenubarShortcut>Ctrl+S</MenubarShortcut></MenubarItem>
        <MenubarItem>另存为...</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>编辑</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>撤销 <MenubarShortcut>Ctrl+Z</MenubarShortcut></MenubarItem>
        <MenubarItem>重做 <MenubarShortcut>Ctrl+Y</MenubarShortcut></MenubarItem>
        <MenubarSeparator />
        <MenubarItem>剪切 <MenubarShortcut>Ctrl+X</MenubarShortcut></MenubarItem>
        <MenubarItem>复制 <MenubarShortcut>Ctrl+C</MenubarShortcut></MenubarItem>
        <MenubarItem>粘贴 <MenubarShortcut>Ctrl+V</MenubarShortcut></MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</div>

```vue
<template>
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>文件</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>新建</MenubarItem>
        <MenubarItem>打开 <MenubarShortcut>Ctrl+O</MenubarShortcut></MenubarItem>
        <MenubarSeparator />
        <MenubarItem>保存 <MenubarShortcut>Ctrl+S</MenubarShortcut></MenubarItem>
      </MenubarContent>
    </MenubarMenu>
    <MenubarMenu>
      <MenubarTrigger>编辑</MenubarTrigger>
      <MenubarContent>
        <MenubarItem>撤销 <MenubarShortcut>Ctrl+Z</MenubarShortcut></MenubarItem>
        <MenubarItem>重做 <MenubarShortcut>Ctrl+Y</MenubarShortcut></MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Menubar | 菜单栏根容器 |
| MenubarMenu | 菜单项容器 |
| MenubarTrigger | 菜单触发器 |
| MenubarContent | 菜单内容 |
| MenubarItem | 菜单项 |
| MenubarSeparator | 分隔线 |
| MenubarShortcut | 快捷键提示 |
| MenubarLabel | 标签 |
| MenubarGroup | 分组 |
| MenubarCheckboxItem | 复选项 |
| MenubarRadioGroup | 单选组 |
| MenubarRadioItem | 单选项 |
| MenubarSub | 子菜单 |
| MenubarSubTrigger | 子菜单触发器 |
| MenubarSubContent | 子菜单内容 |
