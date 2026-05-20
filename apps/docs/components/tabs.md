<script setup>
import { Tabs, TabsContent, TabsList, TabsTrigger, Card, CardContent, CardHeader, CardTitle } from '@iie-design/ui'
</script>

# Tabs 标签页

标签页切换组件。

## 基础用法

<div class="demo-container">
  <Tabs default-value="account">
    <TabsList>
      <TabsTrigger value="account">账户</TabsTrigger>
      <TabsTrigger value="password">密码</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <Card>
        <CardHeader>
          <CardTitle>账户信息</CardTitle>
        </CardHeader>
        <CardContent>
          <p>在这里管理您的账户设置。</p>
        </CardContent>
      </Card>
    </TabsContent>
    <TabsContent value="password">
      <Card>
        <CardHeader>
          <CardTitle>修改密码</CardTitle>
        </CardHeader>
        <CardContent>
          <p>在这里修改您的密码。</p>
        </CardContent>
      </Card>
    </TabsContent>
  </Tabs>
</div>

```vue
<template>
  <Tabs default-value="account">
    <TabsList>
      <TabsTrigger value="account">账户</TabsTrigger>
      <TabsTrigger value="password">密码</TabsTrigger>
    </TabsList>
    <TabsContent value="account">
      <Card>
        <CardHeader>
          <CardTitle>账户信息</CardTitle>
        </CardHeader>
        <CardContent>
          <p>在这里管理您的账户设置。</p>
        </CardContent>
      </Card>
    </TabsContent>
    <TabsContent value="password">
      <Card>
        <CardHeader>
          <CardTitle>修改密码</CardTitle>
        </CardHeader>
        <CardContent>
          <p>在这里修改您的密码。</p>
        </CardContent>
      </Card>
    </TabsContent>
  </Tabs>
</template>
```

## 子组件

| 组件 | 说明 |
|------|------|
| Tabs | 标签页根容器 |
| TabsList | 标签列表 |
| TabsTrigger | 标签触发器 |
| TabsContent | 标签内容 |
