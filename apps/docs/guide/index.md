# 介绍

IIE Design 是一个企业级 Vue 3 组件库，基于 shadcn-vue 构建。

## 特性

- **Vue 3 + TypeScript** - 完整类型安全，Composition API
- **Tailwind CSS v4** - CSS-first 配置，设计 tokens
- **shadcn-vue 基础** - 在成熟 primitives 上的企业封装
- **Monorepo 架构** - 模块化包结构

## 架构

```
packages/
  ui        ← 核心 UI 组件（VirtualList 等）
  request   ← 基于 axios 的 HTTP 客户端
```

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发
pnpm dev

# 构建所有包
pnpm build
```
