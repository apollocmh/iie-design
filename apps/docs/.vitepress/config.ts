import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  title: 'IIE Design',
  description: 'Enterprise Vue 3 Component Library',
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': resolve(__dirname, '../../../packages/ui/src'),
        '@iie-design/ui': resolve(__dirname, '../../../packages/ui/src/index.ts'),
        '@iie-design/tokens': resolve(__dirname, '../../../packages/tokens/src/index.css'),
        '@iie-design/hooks': resolve(__dirname, '../../../packages/hooks/src/index.ts'),
        '@iie-design/utils': resolve(__dirname, '../../../packages/utils/src/index.ts'),
      },
    },
  },
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/' },
      { text: '组件', link: '/components/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '介绍', link: '/guide/' },
            { text: '安装', link: '/guide/installation' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Textarea 文本域', link: '/components/textarea' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Select 选择器', link: '/components/select' },
            { text: 'Badge 徽标', link: '/components/badge' },
          ],
        },
        {
          text: '布局组件',
          items: [
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Separator 分隔线', link: '/components/separator' },
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Accordion 折叠面板', link: '/components/accordion' },
          ],
        },
        {
          text: '反馈组件',
          items: [
            { text: 'Dialog 对话框', link: '/components/dialog' },
            { text: 'Alert 提示', link: '/components/alert' },
            { text: 'AlertDialog 确认框', link: '/components/alert-dialog' },
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: 'Progress 进度条', link: '/components/progress' },
          ],
        },
        {
          text: '数据展示',
          items: [
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Tooltip 提示框', link: '/components/tooltip' },
            { text: 'HoverCard 悬浮卡片', link: '/components/hover-card' },
            { text: 'ScrollArea 滚动区域', link: '/components/scroll-area' },
          ],
        },
        {
          text: '导航组件',
          items: [
            { text: 'DropdownMenu 下拉菜单', link: '/components/dropdown-menu' },
            { text: 'Menubar 菜单栏', link: '/components/menubar' },
            { text: 'NavigationMenu 导航菜单', link: '/components/navigation-menu' },
            { text: 'Sheet 抽屉', link: '/components/sheet' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-org/iie-design' },
    ],
    search: {
      provider: 'local',
    },
  },
})
