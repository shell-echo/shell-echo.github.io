import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme } from 'vitepress'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const GENERATED_DIR = path.join(__dirname, 'generated')

interface SyncPageMeta {
  project: string
  repo: string
  branch: string
  repoRel: string
  editUrl: string
  blobUrl: string
  sha: string
  shortSha: string
  date: string
}

interface SyncMeta {
  generatedAt: string
  totalDocs: number
  totalAssets: number
  projects: Record<string, { repo: string; branch: string; shortSha: string; date: string; docCount: number }>
  pages: Record<string, SyncPageMeta>
}

interface GeneratedSidebars {
  en: Record<string, DefaultTheme.SidebarItem[]>
  zh: Record<string, DefaultTheme.SidebarItem[]>
}

function readJsonOrFallback<T>(filename: string, fallback: T): T {
  const full = path.join(GENERATED_DIR, filename)
  if (!fs.existsSync(full)) return fallback
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8')) as T
  } catch {
    return fallback
  }
}

const sidebars = readJsonOrFallback<GeneratedSidebars>('sidebars.json', { en: {}, zh: {} })
const syncMeta = readJsonOrFallback<SyncMeta>('sync-meta.json', {
  generatedAt: '',
  totalDocs: 0,
  totalAssets: 0,
  projects: {},
  pages: {},
})

function resolveEditUrl({
  filePath,
  frontmatter,
}: {
  filePath: string
  frontmatter?: Record<string, unknown>
}): string {
  if (typeof frontmatter?.editUrl === 'string' && frontmatter.editUrl) {
    return frontmatter.editUrl
  }
  return `https://github.com/shell-echo/shell-echo.github.io/edit/main/docs/${filePath}`
}

export default defineConfig({
  title: 'shell-echo',
  description: 'Composable AI Agent Infrastructure — Sandbox, Veronica, and Browser Client',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#0f172a' }],
  ],

  themeConfig: {
    logo: '/logo.png',
    siteTitle: 'shell-echo',
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档',
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/shell-echo' },
    ],
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      themeConfig: {
        nav: [
          { text: 'Sandbox', link: '/sandbox/', activeMatch: '^/sandbox/' },
          { text: 'Veronica', link: '/veronica/', activeMatch: '^/veronica/' },
          { text: 'Browser Client', link: '/browser-client/', activeMatch: '^/browser-client/' },
          {
            text: 'GitHub',
            items: [
              { text: 'shell-echo / sandbox', link: 'https://github.com/shell-echo/sandbox' },
              { text: 'shell-echo / veronica', link: 'https://github.com/shell-echo/veronica' },
              { text: 'shell-echo / browser-client-monorepo', link: 'https://github.com/shell-echo/browser-client-monorepo' },
            ],
          },
        ],
        sidebar: sidebars.en,
        editLink: {
          pattern: resolveEditUrl,
          text: 'Edit this page on GitHub',
        },
        outline: {
          level: [2, 3],
          label: 'On this page',
        },
        footer: {
          message: 'Open-source AI Agent & Browser Infrastructure · MIT Licensed',
          copyright: 'Copyright © shell-echo',
        },
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: 'shell-echo',
      description: '可组合 AI Agent 与浏览器基础设施 —— Sandbox、Veronica 与 Browser Client',
      themeConfig: {
        nav: [
          { text: 'Sandbox', link: '/zh/sandbox/', activeMatch: '^/zh/sandbox/' },
          { text: 'Veronica', link: '/zh/veronica/', activeMatch: '^/zh/veronica/' },
          { text: 'Browser Client', link: '/zh/browser-client/', activeMatch: '^/zh/browser-client/' },
          {
            text: 'GitHub 仓库',
            items: [
              { text: 'shell-echo / sandbox', link: 'https://github.com/shell-echo/sandbox' },
              { text: 'shell-echo / veronica', link: 'https://github.com/shell-echo/veronica' },
              { text: 'shell-echo / browser-client-monorepo', link: 'https://github.com/shell-echo/browser-client-monorepo' },
            ],
          },
        ],
        sidebar: sidebars.zh,
        editLink: {
          pattern: resolveEditUrl,
          text: '在 GitHub 上编辑此页',
        },
        outline: {
          level: [2, 3],
          label: '页面导航',
        },
        docFooter: {
          prev: '上一页',
          next: '下一页',
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        footer: {
          message: '开源 AI Agent 与浏览器基础设施 · MIT 协议',
          copyright: 'Copyright © shell-echo',
        },
      },
    },
  },
})
