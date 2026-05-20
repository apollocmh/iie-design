# 开发流程

## 依赖管理

### 场景一：某个包单独用的依赖

```bash
# 直接 add，写入具体版本
pnpm add lodash-es --filter @iie-design/request         # dependencies
pnpm add -D vitest --filter @iie-design/ui              # devDependencies
```

结果：`packages/request/package.json` 中出现 `"lodash-es": "^4.17.0"`

### 场景二：多个包共享的依赖（推荐走 catalog）

**第一步：catalog 声明版本（只需一次）**

```yaml
# pnpm-workspace.yaml
catalog:
  lodash-es: ^4.17.0
```

**第二步：各包引用**

```json
// packages/request/package.json
"dependencies": {
  "lodash-es": "catalog:"
}

// packages/utils/package.json（如果也需要）
"dependencies": {
  "lodash-es": "catalog:"
}
```

**第三步：安装**

```bash
pnpm install
```

### 场景三：更新 catalog 中的版本

```yaml
# pnpm-workspace.yaml — 改版本号
catalog:
  lodash-es: ^4.18.0    # 升级
```

```bash
pnpm install  # 所有引用 catalog: 的包同步更新
```

### 场景四：peerDependencies（如 axios）

```bash
# 手动改 package.json，不走 pnpm add
```

```json
// packages/request/package.json
"peerDependencies": {
  "axios": ">=0.24.0"
},
"devDependencies": {
  "axios": "catalog:"    // 开发时用 catalog 版本
}
```

```yaml
# pnpm-workspace.yaml
catalog:
  axios: ^1.9.0
```

---

## 开发

```bash
# 启动文档站
pnpm docs:dev

# 启动 playground
pnpm playground:dev

# 单包构建
pnpm build --filter @iie-design/ui

# 全量构建
pnpm build

# 类型检查
pnpm typecheck

# 代码格式化
pnpm format
```

---

## 添加 shadcn-vue 组件

```bash
# 拉取单个组件
pnpm ui:add button

# 拉取多个
pnpm ui:add card dialog badge
```

组件源码进入 `packages/ui/src/components/`，然后在 `packages/ui/src/index.ts` 中导出。

---

## 发布

### 前置准备

1. 登录私有仓库（首次）

```bash
npm login --registry http://192.168.134.144:14873/
```

2. 设置环境变量

```bash
export NPM_TOKEN=$(npm token create --registry http://192.168.134.144:14873/)
```

### 版本号

手动改各包的 `version` 字段，或后续接入 changesets。

### 发布命令

```bash
# 先做 dry-run 检查（不实际发布，看哪些包会发、发什么内容）
pnpm release:dry

# 正式发布所有包
pnpm release

# 发布单个包
pnpm --filter @iie-design/request publish --no-git-checks
```

### 发布流程（release 脚本做了什么）

```
pnpm release
  └─ pnpm build          # turbo 并行构建所有包
  └─ pnpm -r publish     # 递归发布所有非 private 包
       ├─ prepublishOnly  → 自动触发各包的 build
       ├─ catalog:        → 替换为实际版本号
       ├─ workspace:*     → 替换为实际版本号
       └─ 发布到 publishConfig.registry
```

### 已配置的发布内容（files 字段）

| 包 | 发布内容 |
|---|---------|
| `@iie-design/ui` | `dist/`, `src/styles/`, `src/tokens.css`, `src/components/` |
| `@iie-design/utils` | `dist/` |
| `@iie-design/hooks` | `dist/` |
| `@iie-design/request` | `dist/` |
| `@iie-design/websocket` | `dist/` |
| `@iie-design/tokens` | `src/` (纯 CSS，无构建) |

---

## 消费方使用

```bash
# 安装
pnpm add @iie-design/ui

# 如果私有仓库，需要配置 .npmrc
# @iie-design:registry=http://192.168.134.144:14873/
```

```vue
<script setup>
import { Button, Card } from '@iie-design/ui'
import { useTheme } from '@iie-design/hooks'
import { createService } from '@iie-design/request'
</script>
```

```css
/* 引入样式 */
@import "@iie-design/ui/styles";
```


```bash 

● 正常，还没有 changeset 记录。完整工作流是这样的：

  # 1. 改完代码后，创建 changeset（交互式选包 + 版本号）
  pnpm changeset

  # 2. 升版本 + 生成 changelog
  pnpm changeset version
  
  # 3. 构建 + 发布
  pnpm release

  首次发版可以先创建一个 changeset：

  pnpm changeset
  # 选 @iie-design/request → patch → 写描述

  或者跳过（不推荐）：

  pnpm changeset add --empty

  已配置完成。以后每次改完代码，跑 pnpm changeset 记录变更，最后 pnpm release 一键发版。
```
