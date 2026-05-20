import axios from 'axios'
import { get } from 'lodash-es'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import type {
  ServiceConfig,
  RequestConfig,
  BusinessResponse,
  ResponseFieldMapping,
} from './types'

const defaultFieldMapping: Required<ResponseFieldMapping> = {
  code: 'code',
  successValue: 200,
  data: 'data',
  message: 'message',
}

function resolveField(
  req: ResponseFieldMapping | undefined,
  svc: ResponseFieldMapping | undefined,
  key: keyof ResponseFieldMapping,
): any {
  return req?.[key] ?? svc?.[key] ?? defaultFieldMapping[key]
}

export class HttpService {
  private instance: ReturnType<typeof axios.create>
  private isRefreshing = false
  private pendingQueue: Array<{
    resolve: (token: string) => void
    reject: (error: Error) => void
  }> = []

  private behaviorDefaults = {
    ignoreError: false,
    ignoreErrorCodes: [] as Array<string | number>,
    returnFullResponse: false,
    authErrorCodes: [401] as Array<string | number>,
  }

  constructor(private config: ServiceConfig = {}) {
    // 在构造函数中初始化 axios 实例，此时 config 已可用
    this.instance = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout ?? 30000,
    })
    this.setupInterceptors()
  }

  /** 获取底层 axios 实例（用于高级定制） */
  public get axiosInstance() {
    return this.instance
  }

  // ========== 通用请求方法 ==========
  public async request<T = any>(reqConfig: RequestConfig): Promise<T> {
    const response = await this.instance.request<BusinessResponse>(reqConfig)

    if (reqConfig.responseType === 'blob') {
      return response as unknown as T
    }

    const returnFull =
      reqConfig.returnFullResponse ??
      this.config.returnFullResponse ??
      this.behaviorDefaults.returnFullResponse

    if (returnFull) {
      return response.data as T
    }

    const dataField = resolveField(
      reqConfig.fieldNames,
      this.config.respDataFieldNames,
      'data',
    )
    return get(response.data, dataField) as T
  }

  // ========== HTTP 方法快捷方式 ==========
  public get<T = any>(url: string, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'GET' })
  }

  public post<T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'POST', data })
  }

  public put<T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'PUT', data })
  }

  public delete<T = any>(url: string, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'DELETE' })
  }

  public patch<T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'PATCH', data })
  }

  public head<T = any>(url: string, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'HEAD' })
  }

  public options<T = any>(url: string, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, url, method: 'OPTIONS' })
  }

  // ========== 文件下载 ==========
  public async download(
    url: string,
    filename: string,
    config?: RequestConfig,
  ): Promise<void> {
    const response = await this.request<AxiosResponse<Blob>>({
      url,
      method: 'GET',
      responseType: 'blob',
      returnFullResponse: true,
      ...config,
    })

    const disposition = response.headers?.['content-disposition']
    const fromHeader = disposition?.match(/filename[*]?=(?:UTF-8'')?(.+)/)?.[1]
    const finalName = fromHeader ? decodeURIComponent(fromHeader) : filename

    this.saveBlob(response.data, finalName)
  }

  private saveBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // ========== 拦截器设置 ==========
  private setupInterceptors(): void {
    this.instance.interceptors.request.use((cfg: InternalAxiosRequestConfig) => {
      if (this.config.getToken) {
        const token = this.config.getToken()
        if (token) {
          cfg.headers.Authorization = token
        }
      }
      return cfg
    })

    this.instance.interceptors.response.use(
      (response: AxiosResponse) => this.handleSuccessResponse(response),
      (error: any) => this.handleErrorResponse(error),
    )
  }

  private handleSuccessResponse(response: AxiosResponse): AxiosResponse {
    const req = response.config as RequestConfig

    if (req.responseType === 'blob') {
      return response
    }

    const codeField = resolveField(
      req.fieldNames,
      this.config.respDataFieldNames,
      'code',
    )
    const successCode = resolveField(
      req.fieldNames,
      this.config.respDataFieldNames,
      'successValue',
    )
    const msgField = resolveField(
      req.fieldNames,
      this.config.respDataFieldNames,
      'message',
    )
    const ignoreError =
      req.ignoreError ?? this.config.ignoreError ?? this.behaviorDefaults.ignoreError
    const ignoreCodes =
      req.ignoreErrorCodes ??
      this.config.ignoreErrorCodes ??
      this.behaviorDefaults.ignoreErrorCodes
    const authCodes = this.config.authErrorCodes ?? this.behaviorDefaults.authErrorCodes

    const res = response.data
    const code = get(res, codeField)

    if (code === successCode || ignoreCodes.includes(code)) {
      return response
    }

    const message = get(res, msgField) || 'Error'

    if (authCodes.includes(code)) {
      if (!this.config.refreshToken) {
        this.config.onAuthError?.({ code, message, response, config: req })
        throw new Error(message)
      }

      if (!this.isRefreshing) {
        this.isRefreshing = true

        this.config
          .refreshToken!()
          .then((newToken) => {
            this.flushPending(null, newToken)
          })
          .catch((err) => {
            this.flushPending(err)
            this.config.onAuthError?.({ code, message, response, config: req })
          })
          .finally(() => {
            this.isRefreshing = false
          })
      }

      return new Promise((resolve, reject) => {
        this.addPending(
          (newToken) => {
            req.headers = { ...req.headers, Authorization: newToken }
            this.instance.request(req).then(resolve).catch(reject)
          },
          (error) => reject(error),
        )
      }) as unknown as AxiosResponse
    }

    if (!ignoreError) {
      this.config.onBusinessError?.({ message, code, response, config: req })
    }

    throw new Error(message)
  }

  private async handleErrorResponse(error: any): Promise<any> {
    const req = (error.config as RequestConfig) || {}
    const ignoreError =
      req.ignoreError ?? this.config.ignoreError ?? this.behaviorDefaults.ignoreError

    if (axios.isCancel(error)) {
      throw error
    }

    if (ignoreError) {
      throw error
    }

    if (req.responseType === 'blob') {
      const message = `下载失败：${error.message || '未知错误'}`
      this.config.onNetworkError?.({ message, error, config: req })
      throw new Error(message)
    }

    const msgField = resolveField(
      req.fieldNames,
      this.config.respDataFieldNames,
      'message',
    )
    const message =
      get(error, `response.data.${msgField}`) ||
      error.message ||
      '请求错误'

    this.config.onNetworkError?.({ message, error, config: req })
    throw error
  }

  private addPending(
    resolve: (token: string) => void,
    reject: (error: Error) => void,
  ): void {
    this.pendingQueue.push({ resolve, reject })
  }

  private flushPending(error: Error | null, token?: string): void {
    this.pendingQueue.forEach(({ resolve, reject }) => {
      if (error || !token) {
        reject(error || new Error('token 刷新失败'))
      } else {
        resolve(token)
      }
    })
    this.pendingQueue = []
  }
}
