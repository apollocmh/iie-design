import type { AxiosRequestConfig, AxiosResponse } from 'axios'

/** 通用业务响应结构 */
export interface BusinessResponse<T = any> {
  code: number
  message: string
  data: T
  [key: string]: unknown
}

/** 业务响应字段映射 */
export interface ResponseFieldMapping {
  /** 业务状态码字段名，支持 lodash-style 路径，默认 'code' */
  code?: string
  /** 业务成功状态码，默认 200 */
  successValue?: string | number
  /** 业务数据字段名，默认 'data' */
  data?: string
  /** 业务消息字段名，默认 'message' */
  message?: string
}

/** createService 配置 */
export interface ServiceConfig {
  /** 基础 URL */
  baseURL?: string
  /** 超时时间（毫秒），默认 30000 */
  timeout?: number

  /** 业务响应字段映射 */
  respDataFieldNames?: ResponseFieldMapping

  // —— 行为配置 ——
  /** 默认忽略错误提示 */
  ignoreError?: boolean
  /** 默认忽略的业务错误码列表 */
  ignoreErrorCodes?: Array<string | number>
  /** 默认返回完整响应而非 data 字段 */
  returnFullResponse?: boolean
  /** 认证失败的业务错误码，触发 onAuthError，默认 [401] */
  authErrorCodes?: Array<string | number>

  // —— 钩子 ——
  /** 获取 token，用于自动附加 Authorization 头 */
  getToken?: () => string | null | undefined
  /**
   * 刷新 token（双 token 模式）
   * 返回新的 access token，内部自动重试失败的请求
   * 不配置则 auth 错误直接触发 onAuthError
   */
  refreshToken?: () => Promise<string>
  /** 业务错误回调（code !== successCode 时触发） */
  onBusinessError?: (ctx: {
    message: string
    code: string | number
    response: AxiosResponse
    config: RequestConfig
  }) => void
  /** HTTP / 网络错误回调 */
  onNetworkError?: (ctx: {
    message: string
    error: Error
    config: RequestConfig
  }) => void
  /** 认证失败回调（refreshToken 失败或未配置时触发） */
  onAuthError?: (ctx: {
    code: string | number
    message: string
    response: AxiosResponse
    config: RequestConfig
  }) => void
}

/** 单次请求配置（可覆盖 ServiceConfig） */
export interface RequestConfig extends AxiosRequestConfig {
  /** 本次请求的字段映射覆盖 */
  fieldNames?: ResponseFieldMapping

  /** 忽略本次请求的错误提示 */
  ignoreError?: boolean
  /** 忽略指定业务错误码 */
  ignoreErrorCodes?: Array<string | number>
  /** 返回完整响应 */
  returnFullResponse?: boolean
}
