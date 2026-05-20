// types.ts
import type { VNode, Component } from 'vue'

/**
 * 列配置，用于多列虚拟列表（水平滚动）
 */
export interface Column {
  /** 列宽度（像素） */
  width: number
}

/**
 * 虚拟列表组件属性
 */
export interface VirtualListProps {
  /** 是否启用虚拟滚动（设为 false 则渲染全部列表项） */
  virtual?: boolean
  /** 会话标识，用于增强 item key 的唯一性（与 applySessionIdToItemKey 配合） */
  sessionId?: string
  /** 是否显示滚动条（默认隐藏滚动条但保留滚动功能） */
  showScrollbar?: boolean
  /** 列配置数组，用于多列水平滚动场景 */
  columns?: Column[]
  /** 渲染单个列的自定义渲染函数（多列模式） */
  renderCol?: (params: { column: Column; left: number; item: any; key: number }) => VNode
  /** 渲染整个行（包含所有列）的自定义渲染函数（多列模式） */
  renderItemWithCols?: (params: {
    item: any
    index: number
    startColIndex: number
    endColIndex: number
    columns: Column[]
    getLeft: (colIndex: number) => number
  }) => VNode
  /** 列表数据源 */
  items?: any[]
  /** 列表项的最小高度（像素），用于计算缓冲区大小，默认 0 表示使用 itemEstimatedSize */
  itemMinSize?: number
  /** 列表项的预估高度（像素），默认 50，用于初始布局和未测量项 */
  itemEstimatedSize?: number
  /** 是否允许列表项高度变化后自动调整布局（启用 ResizeObserver） */
  itemResizable?: boolean
  /** 应用于滚动内容容器（.ds-virtual-list-items）的样式对象 */
  itemsStyle?: Record<string, any>
  /** 可见项容器的 HTML 标签名，默认为 'div' */
  visibleItemsTag?: string
  /** 透传给可见项容器的属性（如 class, id 等） */
  visibleItemsProps?: Record<string, any>
  /** 是否忽略列表项尺寸变化（禁用自动调整） */
  ignoreItemResize?: boolean
  /** 滚动事件的回调 */
  onScroll?: (e: Event) => void
  /** 鼠标滚轮事件的回调（当 catchWheel 为 false 时透传） */
  onWheel?: (e: WheelEvent) => void
  /** 容器尺寸变化时的回调 */
  onResize?: (entry: ResizeObserverEntry) => void
  /** 默认滚动到的项的 key（优先级低于 defaultScrollIndex） */
  defaultScrollKey?: string
  /** 默认滚动到的项的索引 */
  defaultScrollIndex?: number
  /** 从列表项中获取唯一标识 key 的函数，用于高度缓存和索引映射 */
  getKey: (item: any) => string
  /** 内容区域顶部内边距（像素） */
  paddingTop?: number
  /** 内容区域底部内边距（像素） */
  paddingBottom?: number
  /** 自定义列表项组件，若提供则替代默认的 slot 内容 */
  ItemComponent?: Component
  /** 空列表时显示的占位内容（VNode 或字符串） */
  empty?: VNode | string
  /** 根节点的自定义 class */
  className?: string
  /** 根节点的内联样式对象 */
  style?: Record<string, any>
  /** 滚动内容区域（.ds-virtual-list-items）的自定义 class */
  itemsClassName?: string
  /** 底部插槽内容（VNode 或字符串） */
  footer?: VNode | string
  /** 头部插槽内容（VNode 或字符串） */
  header?: VNode | string
  /** 外部容器的 ref，可传入 Ref 或回调函数 */
  domRef?: any
  /** 内容尺寸变化时的回调（例如列表项高度变化） */
  onContentResize?: () => void
  /** 是否将 sessionId 附加到 item key 上（避免多实例 key 冲突） */
  applySessionIdToItemKey?: boolean
  /** 是否为打印模式（打印时禁用虚拟滚动，显示全部内容） */
  printable?: boolean
  /** 是否阻止 wheel 事件冒泡（若为 true，组件不向外 emit wheel） */
  catchWheel?: boolean
  /** 渲染异常时的回调，用于调试或上报 */
  onRenderAnomaly?: (info: any) => void
  /** 键盘翻页时底部遮挡的额外偏移量（像素） */
  keyboardPageBottomOcclusion?: number
  /** 是否避免在列表 ref 更新时自动同步视口 */
  avoidSyncViewportOnListRefUpdated?: boolean
  /** 可见区域上下额外渲染的缓冲项数量，默认 8 */
  overscan?: number
  /** 是否初始化时直接吸附底部，默认 false */
  initStickyBottom?: boolean
}

/**
 * 滚动状态，用于记录滚动位置和容器尺寸
 */
export interface ScrollState {
  /** 可视区域高度（px） */
  listHeight?: number
  /** 当前垂直滚动位置（scrollTop） */
  scrollTop: number
  /** 当前水平滚动位置（scrollLeft） */
  scrollLeft: number
  /** 可视区域宽度（px） */
  listWidth: number
}

/**
 * 当前渲染的索引范围（垂直和水平方向）
 */
export interface IndexRange {
  /** 垂直方向起始索引（包含） */
  verticalStartIndex: number
  /** 垂直方向结束索引（包含） */
  verticalEndIndex: number
  /** 水平方向起始索引（包含） */
  horizontalStartIndex: number
  /** 水平方向结束索引（包含） */
  horizontalEndIndex: number
  // 移除了 prependIndexes（前置插入项不再使用绝对定位）
}

/**
 * 组件暴露给父组件的方法
 */
export interface VirtualListExpose {
  /**
   * 滚动到指定位置或项
   * @param options - 滚动选项，支持像素位置、索引、key 或顶部/底部
   */
  scrollTo: (options: {
    left?: number
    top?: number
    index?: number
    key?: string
    position?: 'top' | 'bottom' | 'center'
    behavior?: ScrollBehavior
    debounce?: boolean
  }) => void
  /** 强制重新计算视口范围并更新渲染 */
  syncViewport: () => void
  /** 根据 key 获取该项顶部相对于滚动容器顶部的偏移量（px） */
  getOffsetTopOfKey: (key: string) => number | undefined
  /** 判断指定 key 的项是否完整地在当前视口内可见 */
  isKeyVisible: (key: string) => boolean
  isAtBottom: () => boolean
  getRootEle: () => HTMLDivElement | null
}

/**
 * 通过 provide/inject 传递给子组件（VirtualListItem）的上下文
 */
export interface VirtualListContext {
  /** 注册列表项尺寸变化，由 VirtualListItem 调用 */
  registerItemResize: (key: string, element: HTMLElement, isFirst: boolean) => void
  /** 获取指定列的水平偏移量（用于多列布局） */
  getHorizontalOffset: (colIndex: number) => number
  /** 当前水平可见范围的起始索引 */
  horizontalStartIndex: number
  /** 当前水平可见范围的结束索引 */
  horizontalEndIndex: number
  /** 列配置数组 */
  columns: Column[]
  /** 渲染单个列的函数（可选） */
  renderCol?: (params: any) => VNode
  /** 渲染整行的函数（可选） */
  renderItemWithCols?: (params: any) => VNode
}
