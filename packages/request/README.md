# @iie-design/request

基于 axios 的 HTTP 客户端，支持业务错误处理、双 token 刷新、字段映射。

## 安装

```bash
pnpm add @iie-design/request axios lodash-es
```

`axios` 和 `lodash-es` 是 peerDependencies，需要自行安装。

## 快速开始

```ts
import { HttpService } from '@iie-design/request'

const http = new HttpService({
  baseURL: '/api',
  timeout: 30000,

  getToken: () => localStorage.getItem('token'),
  onBusinessError: ({ message }) => toast.error(message),
  onAuthError: () => {
    localStorage.removeItem('token')
    router.push('/login')
  },
})

// 使用
const user = await http.get('/user/profile')
const res = await http.post('/users', { name: 'test' })
```

## API

### `new HttpService(options)`

创建 HTTP 客户端实例。

#### options

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `baseURL` | `string` | - | 基础 URL |
| `timeout` | `number` | `30000` | 超时时间（毫秒） |
| `respDataFieldNames` | `ResponseFieldMapping` | - | 业务响应字段映射 |
| `ignoreError` | `boolean` | `false` | 默认忽略错误提示 |
| `ignoreErrorCodes` | `Array<string\|number>` | `[]` | 默认忽略的业务错误码 |
| `returnFullResponse` | `boolean` | `false` | 默认返回完整响应 |
| `authErrorCodes` | `Array<string\|number>` | `[401]` | 认证失败的业务错误码 |
| `getToken` | `() => string \| null` | - | 获取 token |
| `refreshToken` | `() => Promise<string>` | - | 刷新 token（双 token 模式） |
| `onBusinessError` | `(ctx) => void` | - | 业务错误回调 |
| `onNetworkError` | `(ctx) => void` | - | 网络错误回调 |
| `onAuthError` | `(ctx) => void` | - | 认证失败回调 |

#### ResponseFieldMapping

```ts
{
  code?: string          // 业务状态码字段名，默认 'code'
  successValue?: string | number  // 成功状态码，默认 200
  data?: string          // 数据字段名，默认 'data'
  message?: string       // 消息字段名，默认 'message'
}
```

支持 lodash-style 路径，如 `'meta.status.code'`。

### HTTP 方法

```ts
http.get<T>(url, config?)
http.post<T>(url, data?, config?)
http.put<T>(url, data?, config?)
http.delete<T>(url, config?)
http.patch<T>(url, data?, config?)
http.head<T>(url, config?)
http.options<T>(url, config?)
```

### `http.request<T>(config)`

通用请求方法，所有快捷方法底层都调用它。

```ts
const user = await http.request({
  url: '/users',
  ignoreError: true,
  returnFullResponse: true,
  fieldNames: { code: 'status', successValue: 0 },
})
```

### `http.download(url, filename, config?)`

下载文件，自动解析 Content-Disposition 文件名。

```ts
await http.download('/export/report', 'report.xlsx')
```

### 双 token 刷新

```ts
const http = new HttpService({
  baseURL: '/api',
  authErrorCodes: [100401],
  getToken: () => localStorage.getItem('accessToken'),
  refreshToken: async () => {
    const { data } = await rawAxios.post('/auth/refresh', {
      refreshToken: localStorage.getItem('refreshToken'),
    })
    localStorage.setItem('accessToken', data.accessToken)
    return data.accessToken
  },
  onAuthError: () => {
    localStorage.clear()
    router.push('/login')
  },
})
```

### 底层 axios 实例

```ts
// 用于高级定制（添加自定义拦截器等）
http.axiosInstance.interceptors.request.use(...)
```
