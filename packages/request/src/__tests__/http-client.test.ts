// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest'
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios'

// —— Mock axios ——
let requestInterceptor: ((cfg: InternalAxiosRequestConfig) => InternalAxiosRequestConfig) | null = null
let responseFulfilled: ((res: AxiosResponse) => any) | null = null
let responseRejected: ((error: any) => any) | null = null
let mockRequestFn: ReturnType<typeof vi.fn>
let mockCreateFn: ReturnType<typeof vi.fn>

const mockInstance = {
  interceptors: {
    request: { use: vi.fn() },
    response: { use: vi.fn() },
  },
  request: vi.fn(),
  defaults: {},
}

vi.mock('axios', () => {
  mockRequestFn = vi.fn()
  mockCreateFn = vi.fn(() => {
    mockInstance.request = mockRequestFn
    return mockInstance
  })
  return {
    default: {
      create: mockCreateFn,
      isCancel: vi.fn((err: any) => err?.__CANCEL__ === true),
    },
  }
})

// —— 动态导入 ——
let HttpService: typeof import('../http-client').HttpService

beforeEach(async () => {
  vi.clearAllMocks()
  requestInterceptor = null
  responseFulfilled = null
  responseRejected = null

  mockInstance.interceptors.request.use.mockImplementation((fn: any) => {
    requestInterceptor = fn
  })
  mockInstance.interceptors.response.use.mockImplementation((onF: any, onR: any) => {
    responseFulfilled = onF
    responseRejected = onR
  })

  const mod = await import('../http-client')
  HttpService = mod.HttpService
})

// —— 辅助函数 ——
function makeResponse(data: any, config: any = {}): AxiosResponse {
  return {
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: { headers: {}, ...config },
  } as unknown as AxiosResponse
}

function setupDownloadMocks() {
  const originalCreateObjectURL = URL.createObjectURL
  const originalRevokeObjectURL = URL.revokeObjectURL
  URL.createObjectURL = vi.fn(() => 'blob:mock')
  URL.revokeObjectURL = vi.fn()

  const clickSpy = vi.fn()
  const anchor = { href: '', download: '', click: clickSpy } as unknown as HTMLAnchorElement
  const createElementSpy = vi.spyOn(document, 'createElement').mockReturnValue(anchor)
  const appendSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(() => anchor)
  const removeSpy = vi.spyOn(document.body, 'removeChild').mockImplementation(() => anchor)

  return {
    clickSpy,
    anchor,
    restore() {
      createElementSpy.mockRestore()
      appendSpy.mockRestore()
      removeSpy.mockRestore()
      URL.createObjectURL = originalCreateObjectURL
      URL.revokeObjectURL = originalRevokeObjectURL
    },
  }
}

// ========================================
// HttpService 构造
// ========================================
describe('HttpService 构造', () => {
  it('创建实例且带 axiosInstance', () => {
    const http = new HttpService()
    expect(http).toBeInstanceOf(HttpService)
    expect(http.axiosInstance).toBe(mockInstance)
  })

  it('默认 timeout 30000', () => {
    new HttpService()
    expect(mockCreateFn).toHaveBeenCalledWith(
      expect.objectContaining({ timeout: 30000 }),
    )
  })

  it('自定义 baseURL 和 timeout', () => {
    new HttpService({ baseURL: '/api', timeout: 5000 })
    expect(mockCreateFn).toHaveBeenCalledWith(
      expect.objectContaining({ baseURL: '/api', timeout: 5000 }),
    )
  })

  it('无配置时使用默认值', () => {
    new HttpService()
    expect(mockCreateFn).toHaveBeenCalledWith(
      expect.objectContaining({ baseURL: undefined, timeout: 30000 }),
    )
  })
})

// ========================================
// 请求拦截器
// ========================================
describe('请求拦截器', () => {
  it('自动附加 token', () => {
    new HttpService({ getToken: () => 'my-token' })
    const cfg = requestInterceptor!({ headers: {} } as unknown as InternalAxiosRequestConfig)
    expect(cfg.headers.Authorization).toBe('my-token')
  })

  it('getToken 返回 undefined 不附加', () => {
    new HttpService({ getToken: () => undefined })
    const cfg = requestInterceptor!({ headers: {} } as unknown as InternalAxiosRequestConfig)
    expect(cfg.headers.Authorization).toBeUndefined()
  })

  it('getToken 返回 null 不附加', () => {
    new HttpService({ getToken: () => null })
    const cfg = requestInterceptor!({ headers: {} } as unknown as InternalAxiosRequestConfig)
    expect(cfg.headers.Authorization).toBeUndefined()
  })

  it('getToken 返回空字符串不附加', () => {
    new HttpService({ getToken: () => '' })
    const cfg = requestInterceptor!({ headers: {} } as unknown as InternalAxiosRequestConfig)
    expect(cfg.headers.Authorization).toBeUndefined()
  })

  it('未配置 getToken 不附加', () => {
    new HttpService({})
    const cfg = requestInterceptor!({ headers: {} } as unknown as InternalAxiosRequestConfig)
    expect(cfg.headers.Authorization).toBeUndefined()
  })

  it('返回 cfg 对象（链式传递）', () => {
    new HttpService({ getToken: () => 't' })
    const input = { headers: {}, url: '/test' } as unknown as InternalAxiosRequestConfig
    const result = requestInterceptor!(input)
    expect(result).toBe(input)
  })
})

// ========================================
// 响应拦截器 — 业务成功
// ========================================
describe('响应拦截器 — 业务成功', () => {
  it('code === successCode 时原样返回', () => {
    new HttpService({ onBusinessError: vi.fn() })
    const res = makeResponse({ code: 200, data: 'ok', message: '' })
    expect(responseFulfilled!(res)).toBe(res)
  })

  it('自定义 successValue = 0', () => {
    new HttpService({ respDataFieldNames: { successValue: 0 } })
    const res = makeResponse({ code: 0, data: 'ok' })
    expect(responseFulfilled!(res)).toBe(res)
  })

  it('自定义 successValue = "0000"（字符串）', () => {
    new HttpService({ respDataFieldNames: { successValue: '0000' } })
    const res = makeResponse({ code: '0000', data: 'ok' })
    expect(responseFulfilled!(res)).toBe(res)
  })

  it('code !== successCode 时不是成功', () => {
    new HttpService({ onBusinessError: vi.fn() })
    const res = makeResponse({ code: 201, data: 'ok' })
    expect(() => responseFulfilled!(res)).toThrow()
  })
})

// ========================================
// 响应拦截器 — 字段映射
// ========================================
describe('响应拦截器 — 字段映射', () => {
  it('respDataFieldNames 自定义字段路径', () => {
    new HttpService({
      respDataFieldNames: { code: 'status', successValue: 0 },
      onBusinessError: vi.fn(),
    })
    const res = makeResponse({ status: 0, data: 'ok' })
    expect(responseFulfilled!(res)).toBe(res)
  })

  it('lodash-style 嵌套路径（meta.status.code）', () => {
    new HttpService({
      respDataFieldNames: { code: 'meta.status.code', successValue: 0 },
      onBusinessError: vi.fn(),
    })
    const res = makeResponse({ meta: { status: { code: 0 } }, data: 'ok' })
    expect(responseFulfilled!(res)).toBe(res)
  })

  it('lodash-style 嵌套路径用于 data 提取', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, result: { list: [1, 2, 3] } }),
    )
    const http = new HttpService({
      respDataFieldNames: { data: 'result.list' },
    })
    const result = await http.request({ url: '/test' })
    expect(result).toEqual([1, 2, 3])
  })

  it('默认字段名 code/data/message 兜底', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, data: { id: 1 }, message: 'ok' }),
    )
    const http = new HttpService()
    const result = await http.request({ url: '/test' })
    expect(result).toEqual({ id: 1 })
  })

  it('请求级 fieldNames 覆盖 service 级', () => {
    new HttpService({
      respDataFieldNames: { code: 'code', successValue: 200 },
      onBusinessError: vi.fn(),
    })
    const res = makeResponse(
      { code: 0, data: 'ok' },
      { fieldNames: { code: 'code', successValue: 0 } },
    )
    expect(responseFulfilled!(res)).toBe(res)
  })

  it('请求级 fieldNames 只覆盖部分字段', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ status: 0, result: 'data-value' }),
    )
    const http = new HttpService({
      respDataFieldNames: { code: 'status', successValue: 0, data: 'result' },
    })
    const result = await http.request({
      url: '/test',
      fieldNames: { successValue: 0 },
    })
    expect(result).toBe('data-value')
  })
})

// ========================================
// 响应拦截器 — 业务错误
// ========================================
describe('响应拦截器 — 业务错误', () => {
  it('触发 onBusinessError', () => {
    const onBusinessError = vi.fn()
    new HttpService({ onBusinessError })
    const res = makeResponse({ code: 500, message: '服务器错误' })
    expect(() => responseFulfilled!(res)).toThrow('服务器错误')
    expect(onBusinessError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 500, message: '服务器错误' }),
    )
  })

  it('onBusinessError 回调参数完整性', () => {
    const onBusinessError = vi.fn()
    new HttpService({ onBusinessError })
    const res = makeResponse(
      { code: 500, message: '失败' },
      { url: '/api/test', headers: { 'x-id': '1' } },
    )
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onBusinessError).toHaveBeenCalledWith({
      code: 500,
      message: '失败',
      response: res,
      config: res.config,
    })
  })

  it('message 为空时使用 "Error" 兜底', () => {
    const onBusinessError = vi.fn()
    new HttpService({ onBusinessError })
    const res = makeResponse({ code: 500 })
    expect(() => responseFulfilled!(res)).toThrow('Error')
  })

  it('ignoreError 不触发 onBusinessError', () => {
    const onBusinessError = vi.fn()
    new HttpService({ onBusinessError })
    const res = makeResponse({ code: 500, message: 'err' }, { ignoreError: true })
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onBusinessError).not.toHaveBeenCalled()
  })

  it('ignoreErrorCodes 匹配时不触发', () => {
    const onBusinessError = vi.fn()
    new HttpService({ ignoreErrorCodes: [1001], onBusinessError })
    const res = makeResponse({ code: 1001, message: 'err' })
    expect(responseFulfilled!(res)).toBe(res)
    expect(onBusinessError).not.toHaveBeenCalled()
  })

  it('ignoreErrorCodes 不匹配时正常触发', () => {
    const onBusinessError = vi.fn()
    new HttpService({ ignoreErrorCodes: [1001], onBusinessError })
    const res = makeResponse({ code: 1002, message: 'err' })
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onBusinessError).toHaveBeenCalled()
  })

  it('ignoreErrorCodes 类型严格匹配 — number vs string', () => {
    const onBusinessError = vi.fn()
    new HttpService({ ignoreErrorCodes: [1001], onBusinessError })
    const res = makeResponse({ code: '1001', message: 'err' })
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onBusinessError).toHaveBeenCalled()
  })

  it('service 级 ignoreErrorCodes 对所有请求生效', () => {
    const onBusinessError = vi.fn()
    new HttpService({ ignoreErrorCodes: [4000], onBusinessError })
    const res = makeResponse({ code: 4000, message: 'err' })
    expect(responseFulfilled!(res)).toBe(res)
    expect(onBusinessError).not.toHaveBeenCalled()
  })

  it('请求级 ignoreError 覆盖 service 级', () => {
    const onBusinessError = vi.fn()
    new HttpService({ ignoreError: false, onBusinessError })
    const res = makeResponse({ code: 500, message: 'err' }, { ignoreError: true })
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onBusinessError).not.toHaveBeenCalled()
  })
})

// ========================================
// 响应拦截器 — 认证错误（单 token）
// ========================================
describe('响应拦截器 — 认证错误（单 token）', () => {
  it('触发 onAuthError', () => {
    const onAuthError = vi.fn()
    new HttpService({ authErrorCodes: [401], onAuthError })
    const res = makeResponse({ code: 401, message: '未授权' })
    expect(() => responseFulfilled!(res)).toThrow('未授权')
    expect(onAuthError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 401, message: '未授权' }),
    )
  })

  it('自定义 authErrorCodes', () => {
    const onAuthError = vi.fn()
    new HttpService({ authErrorCodes: [100401], onAuthError })
    const res = makeResponse({ code: 100401, message: 'token 过期' })
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onAuthError).toHaveBeenCalled()
  })

  it('多个 authErrorCodes', () => {
    const onAuthError = vi.fn()
    new HttpService({ authErrorCodes: [401, 403, 100401], onAuthError })
    const res = makeResponse({ code: 403, message: '禁止访问' })
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onAuthError).toHaveBeenCalled()
  })

  it('onAuthError 回调参数完整性', () => {
    const onAuthError = vi.fn()
    new HttpService({ authErrorCodes: [401], onAuthError })
    const res = makeResponse(
      { code: 401, message: '未授权' },
      { url: '/api/user', headers: {} },
    )
    expect(() => responseFulfilled!(res)).toThrow()
    expect(onAuthError).toHaveBeenCalledWith({
      code: 401,
      message: '未授权',
      response: res,
      config: res.config,
    })
  })

  it('未配置 onAuthError 时静默 throw', () => {
    new HttpService({ authErrorCodes: [401] })
    const res = makeResponse({ code: 401, message: '未授权' })
    expect(() => responseFulfilled!(res)).toThrow('未授权')
  })
})

// ========================================
// 响应拦截器 — 双 token 刷新
// ========================================
describe('响应拦截器 — 双 token 刷新', () => {
  it('refreshToken 成功后重试', async () => {
    const refreshToken = vi.fn().mockResolvedValue('new-token')
    const onAuthError = vi.fn()
    new HttpService({ authErrorCodes: [401], refreshToken, onAuthError })

    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'retried' }))

    const res = makeResponse(
      { code: 401, message: '过期' },
      { url: '/test', headers: {} },
    )
    const result = await responseFulfilled!(res)

    expect(refreshToken).toHaveBeenCalledTimes(1)
    expect(result.data.data).toBe('retried')
    expect(onAuthError).not.toHaveBeenCalled()
  })

  it('刷新后新 token 附加到重试请求', async () => {
    const refreshToken = vi.fn().mockResolvedValue('fresh-access-token')
    new HttpService({ authErrorCodes: [401], refreshToken })

    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))

    const res = makeResponse(
      { code: 401, message: '过期' },
      { url: '/test', headers: {} },
    )
    await responseFulfilled!(res)

    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.objectContaining({ Authorization: 'fresh-access-token' }),
      }),
    )
  })

  it('refreshToken 失败触发 onAuthError', async () => {
    const refreshToken = vi.fn().mockRejectedValue(new Error('refresh failed'))
    const onAuthError = vi.fn()
    new HttpService({ authErrorCodes: [401], refreshToken, onAuthError })

    const res = makeResponse(
      { code: 401, message: '过期' },
      { url: '/test', headers: {} },
    )
    await expect(responseFulfilled!(res)).rejects.toThrow('refresh failed')
    expect(onAuthError).toHaveBeenCalled()
  })

  it('并发认证错误只调一次 refreshToken', async () => {
    const refreshToken = vi.fn().mockResolvedValue('new-token')
    new HttpService({ authErrorCodes: [401], refreshToken })

    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))

    const makeAuthRes = () =>
      makeResponse({ code: 401, message: '过期' }, { url: '/test', headers: {} })

    const p1 = responseFulfilled!(makeAuthRes())
    const p2 = responseFulfilled!(makeAuthRes())
    const p3 = responseFulfilled!(makeAuthRes())

    await Promise.all([p1, p2, p3])
    expect(refreshToken).toHaveBeenCalledTimes(1)
  })

  it('并发请求刷新后全部重试成功', async () => {
    const refreshToken = vi.fn().mockResolvedValue('new-token')
    new HttpService({ authErrorCodes: [401], refreshToken })

    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))

    const makeAuthRes = () =>
      makeResponse({ code: 401, message: '过期' }, { url: '/test', headers: {} })

    const results = await Promise.all([
      responseFulfilled!(makeAuthRes()),
      responseFulfilled!(makeAuthRes()),
    ])

    expect(results).toHaveLength(2)
    expect(results[0].data.data).toBe('ok')
    expect(results[1].data.data).toBe('ok')
  })
})

// ========================================
// 响应拦截器 — 特殊场景
// ========================================
describe('响应拦截器 — 特殊场景', () => {
  it('blob 响应不做业务解析', () => {
    new HttpService({ onBusinessError: vi.fn() })
    const res = makeResponse(new Blob(), { responseType: 'blob' })
    expect(responseFulfilled!(res)).toBe(res)
  })
})

// ========================================
// 响应拦截器 — 网络错误
// ========================================
describe('响应拦截器 — 网络错误', () => {
  it('触发 onNetworkError', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = { config: { headers: {} }, message: 'Network Error', response: undefined }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'Network Error' }),
    )
  })

  it('onNetworkError 回调参数完整性', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = {
      config: { headers: {}, url: '/api/test' },
      message: 'timeout',
      response: undefined,
    }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).toHaveBeenCalledWith({
      message: 'timeout',
      error: err,
      config: err.config,
    })
  })

  it('响应体中有错误消息时优先使用', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = {
      config: { headers: {} },
      message: 'Request failed',
      response: { data: { message: '服务不可用' } },
    }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).toHaveBeenCalledWith(
      expect.objectContaining({ message: '服务不可用' }),
    )
  })

  it('响应体无 message 时 fallback 到 error.message', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = {
      config: { headers: {} },
      message: 'timeout of 30000ms exceeded',
      response: { data: {} },
    }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'timeout of 30000ms exceeded' }),
    )
  })

  it('无 response 且无 message 时使用 "请求错误" 兜底', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = {
      config: { headers: {} },
      message: undefined,
      response: undefined,
    }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).toHaveBeenCalledWith(
      expect.objectContaining({ message: '请求错误' }),
    )
  })

  it('blob 下载错误使用特殊消息格式', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = {
      config: { headers: {}, responseType: 'blob' },
      message: 'Network Error',
      response: undefined,
    }
    await expect(responseRejected!(err)).rejects.toThrow('下载失败')
    expect(onNetworkError).toHaveBeenCalledWith(
      expect.objectContaining({ message: '下载失败：Network Error' }),
    )
  })

  it('blob 下载错误 message 为空时使用 "未知错误"', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = {
      config: { headers: {}, responseType: 'blob' },
      message: '',
      response: undefined,
    }
    await expect(responseRejected!(err)).rejects.toThrow('下载失败：未知错误')
  })

  it('ignoreError 静默处理', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = { config: { headers: {}, ignoreError: true }, message: 'Network Error' }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).not.toHaveBeenCalled()
  })

  it('请求取消静默处理', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = { __CANCEL__: true, message: 'canceled', config: {} }
    await expect(responseRejected!(err)).rejects.toThrow()
    expect(onNetworkError).not.toHaveBeenCalled()
  })

  it('无 config 时静默处理', async () => {
    const onNetworkError = vi.fn()
    new HttpService({ onNetworkError })
    const err = { message: 'something', config: undefined, response: undefined }
    await expect(responseRejected!(err)).rejects.toThrow()
  })
})

// ========================================
// request 方法
// ========================================
describe('request 方法', () => {
  it('调用 instance.request 并返回 data 字段', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, data: { id: 1 }, message: 'ok' }),
    )
    const http = new HttpService()
    const result = await http.request({ url: '/users/1' })
    expect(result).toEqual({ id: 1 })
  })

  it('returnFullResponse 返回完整响应', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, data: { name: 'test' }, message: '' }),
    )
    const http = new HttpService({ returnFullResponse: true })
    const result = await http.request({ url: '/test' })
    expect(result).toEqual({ code: 200, data: { name: 'test' }, message: '' })
  })

  it('请求级 returnFullResponse 覆盖 service 级', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, data: { name: 'test' }, message: '' }),
    )
    const http = new HttpService({ returnFullResponse: false })
    const result = await http.request({ url: '/test', returnFullResponse: true })
    expect(result).toEqual({ code: 200, data: { name: 'test' }, message: '' })
  })

  it('请求级 returnFullResponse = false 覆盖 service 级 true', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, data: { name: 'test' }, message: '' }),
    )
    const http = new HttpService({ returnFullResponse: true })
    const result = await http.request({ url: '/test', returnFullResponse: false })
    expect(result).toEqual({ name: 'test' })
  })

  it('blob responseType 返回完整 axios response', async () => {
    const blobRes = {
      data: new Blob(),
      status: 200,
      headers: { 'content-type': 'application/octet-stream' },
      config: {},
    }
    mockRequestFn.mockResolvedValue(blobRes)
    const http = new HttpService()
    const result = await http.request({ url: '/file', responseType: 'blob' })
    expect(result).toBe(blobRes)
  })

  it('fieldNames 优先级：请求 > 服务 > 默认', async () => {
    mockRequestFn.mockResolvedValue(
      makeResponse({ status: 0, result: 'value', msg: '' }),
    )
    const http = new HttpService({
      respDataFieldNames: { code: 'status', successValue: 0, data: 'result' },
    })
    expect(await http.request({ url: '/test' })).toBe('value')

    mockRequestFn.mockResolvedValue(
      makeResponse({ code: 200, payload: 'overridden' }),
    )
    const http2 = new HttpService()
    expect(
      await http2.request({ url: '/test', fieldNames: { data: 'payload' } }),
    ).toBe('overridden')
  })
})

// ========================================
// HTTP 快捷方法
// ========================================
describe('HTTP 快捷方法', () => {
  it('get', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))
    const http = new HttpService()
    await http.get('/users')
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/users', method: 'GET' }),
    )
  })

  it('post', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))
    const http = new HttpService()
    await http.post('/users', { name: 'test' })
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/users', method: 'POST', data: { name: 'test' } }),
    )
  })

  it('put', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))
    const http = new HttpService()
    await http.put('/users/1', { name: 'updated' })
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/users/1', method: 'PUT', data: { name: 'updated' } }),
    )
  })

  it('delete', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))
    const http = new HttpService()
    await http.delete('/users/1')
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/users/1', method: 'DELETE' }),
    )
  })

  it('patch', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: 'ok' }))
    const http = new HttpService()
    await http.patch('/users/1', { name: 'patched' })
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/users/1', method: 'PATCH', data: { name: 'patched' } }),
    )
  })

  it('head', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: '' }))
    const http = new HttpService()
    await http.head('/health')
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/health', method: 'HEAD' }),
    )
  })

  it('options', async () => {
    mockRequestFn.mockResolvedValue(makeResponse({ code: 200, data: '' }))
    const http = new HttpService()
    await http.options('/resource')
    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ url: '/resource', method: 'OPTIONS' }),
    )
  })
})

// ========================================
// download
// ========================================
describe('download', () => {
  it('调用 request 并传 responseType: blob', async () => {
    mockRequestFn.mockResolvedValue({
      data: new Blob(['test']),
      status: 200,
      headers: {},
      config: { headers: {} },
    })
    const { clickSpy, restore } = setupDownloadMocks()
    const http = new HttpService()

    await http.download('/export', 'report.xlsx')

    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({
        url: '/export',
        method: 'GET',
        responseType: 'blob',
        returnFullResponse: true,
      }),
    )
    expect(clickSpy).toHaveBeenCalled()
    restore()
  })

  it('Content-Disposition 解析文件名（ASCII）', async () => {
    mockRequestFn.mockResolvedValue({
      data: new Blob(),
      status: 200,
      headers: { 'content-disposition': 'attachment; filename=report.xlsx' },
      config: { headers: {} },
    })
    const { anchor, restore } = setupDownloadMocks()
    const http = new HttpService()

    await http.download('/export', 'default.xlsx')

    expect(anchor.download).toBe('report.xlsx')
    restore()
  })

  it('Content-Disposition 解析 UTF-8 编码文件名', async () => {
    mockRequestFn.mockResolvedValue({
      data: new Blob(),
      status: 200,
      headers: {
        "content-disposition": "attachment; filename*=UTF-8''%E6%B5%8B%E8%AF%95%E6%8A%A5%E5%91%8A.xlsx",
      },
      config: { headers: {} },
    })
    const { anchor, restore } = setupDownloadMocks()
    const http = new HttpService()

    await http.download('/export', 'default.xlsx')

    expect(anchor.download).toBe('测试报告.xlsx')
    restore()
  })

  it('无 Content-Disposition 时使用默认文件名', async () => {
    mockRequestFn.mockResolvedValue({
      data: new Blob(),
      status: 200,
      headers: {},
      config: { headers: {} },
    })
    const { anchor, restore } = setupDownloadMocks()
    const http = new HttpService()

    await http.download('/export', 'fallback.xlsx')

    expect(anchor.download).toBe('fallback.xlsx')
    restore()
  })

  it('创建并清理 Blob URL', async () => {
    mockRequestFn.mockResolvedValue({
      data: new Blob(['content']),
      status: 200,
      headers: {},
      config: { headers: {} },
    })
    const { restore } = setupDownloadMocks()
    const http = new HttpService()

    await http.download('/export', 'file.txt')

    expect(URL.createObjectURL).toHaveBeenCalled()
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock')
    restore()
  })

  it('可通过 config 覆盖请求参数', async () => {
    mockRequestFn.mockResolvedValue({
      data: new Blob(),
      status: 200,
      headers: {},
      config: { headers: {} },
    })
    const { restore } = setupDownloadMocks()
    const http = new HttpService()

    await http.download('/export', 'file.xlsx', { method: 'POST' })

    expect(mockRequestFn).toHaveBeenCalledWith(
      expect.objectContaining({ method: 'POST' }),
    )
    restore()
  })
})
