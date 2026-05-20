<script setup>
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@iie-design/ui'
</script>

# NavigationMenu 导航菜单

用于网站主导航的菜单组件。

## 基础用法

<div class="demo-container">
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>入门</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div class="grid gap-3 p-4 w-[400px]">
            <NavigationMenuLink href="/guide/">
              <div class="font-medium">介绍</div>
              <p class="text-muted-foreground">了解 IIE Design 的设计理念。</p>
            </NavigationMenuLink>
            <NavigationMenuLink href="/guide/installation">
              <div class="font-medium">安装</div>
              <p class="text-muted-foreground">如何在项目中安装和配置。</p>
            </NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuTrigger>组件</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div class="grid gap-3 p-4 w-[400px]">
            <NavigationMenuLink href="/components/button">
              <div class="font-medium">Button</div>
              <p class="text-muted-foreground">按钮组件。</p>
            </NavigationMenuLink>
            <NavigationMenuLink href="/components/card">
              <div class="font-medium">Card</div>
              <p class="text-muted-foreground">卡片组件。</p>
            </NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</div>

```vue
<template>
  <NavigationMenu>
    <NavigationMenuList>
      <NavigationMenuItem>
        <NavigationMenuTrigger>入门</NavigationMenuTrigger>
        <NavigationMenuContent>
          <div class="grid gap-3 p-4 w-[400px]">
            <NavigationMenuLink href="/guide/">
              <div class="font-medium">介绍</div>
              <p class="text-muted-foreground">了解设计理念。</p>
            </NavigationMenuLink>
          </div>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
  </NavigationMenu>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| NavigationMenu | 导航菜单根容器 |
| NavigationMenuList | 菜单列表 |
| NavigationMenuItem | 菜单项 |
| NavigationMenuTrigger | 触发器 |
| NavigationMenuContent | 下拉内容 |
| NavigationMenuLink | 链接 |
| NavigationMenuIndicator | 指示器 |
| NavigationMenuViewport | 视口 |
