# iie-design

企业级 Vue 3 前端基础设施，基于 pnpm monorepo 构建。

## 包结构

| 包 | 说明 | 版本 |
|------|------|------|
| `@iie-design/ui` | 核心 UI 组件（VirtualList 等） | 0.1.0 |
| `@iie-design/request` | 基于 axios 的 HTTP 客户端 | 0.1.2 |

## 技术栈

- **Vue** 3.5 + **Vite** 8
- **Tailwind CSS** 4（CSS-first）
- **shadcn-vue** + **reka-ui**
- **Turborepo** 构建编排
- **pnpm** workspace + catalog 统一版本
- **Vitest** 测试
- **changesets** 版本管理

## 快速开始

```bash
# 安装依赖
pnpm install

# 开发
pnpm dev

# 构建
pnpm build

# 测试
pnpm test
```

## @iie-design/request

基于 axios 的 HTTP 客户端，支持业务错误处理、双 token 刷新、字段映射。

```ts
import { HttpService } from '@iie-design/request'

const http = new HttpService({
  baseURL: '/api',
  getToken: () => localStorage.getItem('token'),
  onBusinessError: ({ message }) => toast.error(message),
  onAuthError: () => router.push('/login'),
})

const user = await http.get('/user/profile')
```

详见 [packages/request/README.md](packages/request/README.md) 和 [packages/request/llms.txt](packages/request/llms.txt)。

## 发布

```bash
# 记录变更
pnpm changeset

# 升版本 + 构建 + 发布
pnpm release
```

