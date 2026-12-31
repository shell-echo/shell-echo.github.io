import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type DefaultTheme, type HeadConfig } from 'vitepress'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DOCS_DIR = path.resolve(__dirname, '..')
const GENERATED_DIR = path.join(__dirname, 'generated')
const SITE_URL = 'https://shell-echo.github.io'

const PROJECT_DESCRIPTIONS = {
  veronica: {
    en: 'Self-hosted multi-tenant AI Agent platform & OpenAI/MCP gateway with hard token-budget circuit breakers, server-side HITL tool approvals, 4-SPA Web Studio, and offline Go audit witness.',
    zh: '自托管多租户 AI Agent 执行平台与 OpenAI/MCP 网关：调用前硬预算熔断、服务端 HITL 工具审批、四端隔离 Web Studio 与 Python/Go 双语言离线审计。',
  },
  sandbox: {
    en: 'Zero-trust composable Linux sandboxes for AI agents — code execution, cloud browsers, 30fps desktops, Go/Python/TS SDKs, and native MCP.',
    zh: '面向 AI Agent 的零信任可组合 Linux 沙箱基础设施：代码执行、云浏览器、30fps 云桌面，原生支持 MCP 与 Go/Python/TS SDK。',
  },
  'browser-client': {
    en: 'TypeScript monorepo starter for web apps, admin dashboards, and Chrome/Edge MV3 extensions with authorized Port SDK and Browser Agent capabilities.',
    zh: '集 Web 应用、管理后台与 Chrome/Edge MV3 扩展于一体的 TypeScript Monorepo 基座，内置授权 Port SDK 与 Browser Agent 能力层。',
  },
  root: {
    en: 'Composable AI Agent & Browser Infrastructure — Sandbox, Veronica, and Browser Client.',
    zh: '可组合 AI Agent 与浏览器基础设施 —— Sandbox、Veronica 与 Browser Client。',
  },
} as const

function relativePathToCleanUrl(relativePath: string): string {
  const normalized = relativePath.replace(/\\/g, '/')
  if (normalized === 'index.md') return '/'
  if (normalized.endsWith('/index.md')) {
    return `/${normalized.slice(0, -'index.md'.length)}`
  }
  return `/${normalized.replace(/\.md$/, '')}`
}

function detectPageContext(relativePath: string): {
  isZh: boolean
  project: keyof typeof PROJECT_DESCRIPTIONS
  enRelPath: string
  zhRelPath: string
} {
  const normalized = relativePath.replace(/\\/g, '/')
  const isZh = normalized === 'zh/index.md' || normalized.startsWith('zh/')
  const stripped = isZh ? normalized.replace(/^zh\//, '') : normalized
  const firstSegment = stripped.split('/')[0]
  const project: keyof typeof PROJECT_DESCRIPTIONS =
    firstSegment === 'veronica' || firstSegment === 'sandbox' || firstSegment === 'browser-client'
      ? firstSegment
      : 'root'
  return {
    isZh,
    project,
    enRelPath: stripped,
    zhRelPath: `zh/${stripped}`,
  }
}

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
  description: PROJECT_DESCRIPTIONS.root.en,
  cleanUrls: true,
  lastUpdated: false,
  sitemap: {
    hostname: SITE_URL,
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#0f172a' }],
  ],

  transformPageData(pageData) {
    const { isZh, project } = detectPageContext(pageData.relativePath)
    const explicitDesc =
      typeof pageData.frontmatter?.description === 'string'
        ? pageData.frontmatter.description.trim()
        : ''
    if (!explicitDesc) {
      pageData.description = PROJECT_DESCRIPTIONS[project][isZh ? 'zh' : 'en']
    }
  },

  transformHead({ pageData }) {
    if (pageData.isNotFound) {
      return [['meta', { name: 'robots', content: 'noindex' }]]
    }
    const { isZh, project, enRelPath, zhRelPath } = detectPageContext(pageData.relativePath)
    const cleanPath = relativePathToCleanUrl(pageData.relativePath)
    const canonicalUrl = `${SITE_URL}${cleanPath}`
    const pageDescription =
      pageData.description?.trim() || PROJECT_DESCRIPTIONS[project][isZh ? 'zh' : 'en']
    const pageTitle = pageData.title
      ? pageData.title === 'shell-echo'
        ? 'shell-echo — Composable AI Agent & Browser Infrastructure'
        : `${pageData.title} | shell-echo`
      : 'shell-echo'

    const isVeronica = project === 'veronica'
    const ogImage = isVeronica ? `${SITE_URL}/og-veronica.png` : `${SITE_URL}/logo.png`
    const ogImageAlt = isVeronica
      ? 'Veronica — Self-Hosted Multi-Tenant AI Agent Platform & OpenAI/MCP Gateway'
      : 'shell-echo logo'

    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:site_name', content: 'shell-echo' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDescription }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:locale', content: isZh ? 'zh_CN' : 'en_US' }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { property: 'og:image:alt', content: ogImageAlt }],
      ...(isVeronica
        ? ([
            ['meta', { property: 'og:image:width', content: '1280' }],
            ['meta', { property: 'og:image:height', content: '640' }],
          ] as HeadConfig[])
        : []),
      ['meta', { name: 'twitter:card', content: isVeronica ? 'summary_large_image' : 'summary' }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: pageDescription }],
      ['meta', { name: 'twitter:image', content: ogImage }],
    ]

    const hasEn = fs.existsSync(path.join(DOCS_DIR, enRelPath))
    const hasZh = fs.existsSync(path.join(DOCS_DIR, zhRelPath))
    if (hasEn && hasZh) {
      const enUrl = `${SITE_URL}${relativePathToCleanUrl(enRelPath)}`
      const zhUrl = `${SITE_URL}${relativePathToCleanUrl(zhRelPath)}`
      head.push(['link', { rel: 'alternate', hreflang: 'en', href: enUrl }])
      head.push(['link', { rel: 'alternate', hreflang: 'zh-Hans', href: zhUrl }])
      head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: enUrl }])
    }

    if (cleanPath === '/veronica/' || cleanPath === '/zh/veronica/') {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'Veronica',
        alternateName: 'Veronica Platform',
        description: PROJECT_DESCRIPTIONS.veronica[isZh ? 'zh' : 'en'],
        url: canonicalUrl,
        codeRepository: 'https://github.com/shell-echo/veronica',
        license: 'https://opensource.org/licenses/MIT',
        programmingLanguage: ['Python', 'Go', 'TypeScript'],
        image: `${SITE_URL}/og-veronica.png`,
        author: {
          '@type': 'Person',
          name: 'shell-echo',
          url: 'https://github.com/shell-echo',
        },
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)])
    } else if (cleanPath === '/' || cleanPath === '/zh/') {
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'shell-echo',
        description: PROJECT_DESCRIPTIONS.root[isZh ? 'zh' : 'en'],
        url: SITE_URL,
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(jsonLd)])
    }

    return head
  },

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
