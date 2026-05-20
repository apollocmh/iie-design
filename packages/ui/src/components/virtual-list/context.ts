import { provide, inject } from 'vue'
import type { InjectionKey } from 'vue'
import type { VirtualListContext } from './types'

export const VirtualListContextKey: InjectionKey<VirtualListContext> = Symbol('VirtualListContext')

/** 设置上下文 */
export function useProvideSimilarPanelContext(ctx: VirtualListContext) {
  provide(VirtualListContextKey, ctx)
}

/** 使用上下文 */
export function useVirtualListContext() {
  const ctx = inject(VirtualListContextKey)
  if (!ctx) {
    throw new Error('useVirtualListContext must be used within VirtualList')
  }
  return ctx
}
