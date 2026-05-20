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
          text: '数据展示',
          items: [
            { text: 'VirtualList 虚拟列表', link: '/components/virtual-list' },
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
