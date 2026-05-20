<script setup>
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter, Button } from '@iie-design/ui'
</script>

# Card 卡片

卡片容器组件，用于内容分组展示。

## 基础用法

<div class="demo-container">
  <Card>
    <CardHeader>
      <CardTitle>卡片标题</CardTitle>
      <CardDescription>卡片描述信息</CardDescription>
    </CardHeader>
    <CardContent>
      <p>这是卡片的主要内容区域。</p>
    </CardContent>
  </Card>
</div>

```vue
<template>
  <Card>
    <CardHeader>
      <CardTitle>卡片标题</CardTitle>
      <CardDescription>卡片描述信息</CardDescription>
    </CardHeader>
    <CardContent>
      <p>这是卡片的主要内容区域。</p>
    </CardContent>
  </Card>
</template>
```

## 带底部操作

<div class="demo-container">
  <Card>
    <CardHeader>
      <CardTitle>项目设置</CardTitle>
      <CardDescription>管理项目的各项配置</CardDescription>
    </CardHeader>
    <CardContent>
      <p>在这里可以修改项目的名称、描述等信息。</p>
    </CardContent>
    <CardFooter class="flex justify-end gap-2">
      <Button variant="outline">取消</Button>
      <Button>保存</Button>
    </CardFooter>
  </Card>
</div>

```vue
<template>
  <Card>
    <CardHeader>
      <CardTitle>项目设置</CardTitle>
      <CardDescription>管理项目的各项配置</CardDescription>
    </CardHeader>
    <CardContent>
      <p>在这里可以修改项目的名称、描述等信息。</p>
    </CardContent>
    <CardFooter>
      <Button variant="outline">取消</Button>
      <Button>保存</Button>
    </CardFooter>
  </Card>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Card | 卡片根容器 |
| CardHeader | 卡片头部区域 |
| CardTitle | 卡片标题 |
| CardDescription | 卡片描述 |
| CardContent | 卡片内容区域 |
| CardFooter | 卡片底部区域 |
