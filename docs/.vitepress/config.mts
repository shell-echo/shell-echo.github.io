import { defineConfig, type DefaultTheme } from 'vitepress'

function sandboxSidebar(prefix: '' | '/zh'): DefaultTheme.SidebarItem[] {
  const zh = prefix === '/zh'
  const p = `${prefix}/sandbox`
  return [
    {
      text: zh ? '概览与入门' : 'Getting Started',
      items: [
        { text: zh ? '文档总览' : 'Overview', link: `${p}/` },
        { text: zh ? '5 分钟快速开始' : '5-Minute Quickstart', link: `${p}/quickstart` },
        { text: zh ? '系统架构' : 'Architecture', link: `${p}/architecture` },
        { text: zh ? '基准测试' : 'Benchmarks', link: `${p}/benchmarks` },
      ],
    },
    {
      text: zh ? '核心能力与存储' : 'Capabilities & Storage',
      items: [
        { text: zh ? '可组合能力层' : 'Composable Capabilities', link: `${p}/composable-capabilities` },
        { text: zh ? '能力插件标准' : 'Capability Plugin Standard', link: `${p}/capability-plugin-standard` },
        { text: zh ? '实时视频流与录制' : 'Streaming & Recording', link: `${p}/streaming-and-recording` },
        { text: zh ? '工作区存储' : 'Workspace Storage', link: `${p}/workspace-storage` },
      ],
    },
    {
      text: zh ? '部署与运行时' : 'Deployment & Runtimes',
      items: [
        { text: zh ? '部署概览' : 'Deployment Overview', link: `${p}/deployment` },
        { text: 'Docker', link: `${p}/docker` },
        { text: 'Kubernetes', link: `${p}/kubernetes` },
        { text: zh ? 'Apple Container (macOS)' : 'Apple Container (macOS)', link: `${p}/apple-container` },
      ],
    },
    {
      text: zh ? '安全、运维与集成' : 'Security, Ops & Integrations',
      items: [
        { text: zh ? '安全模型' : 'Security', link: `${p}/security` },
        { text: zh ? '角色与进程' : 'Roles & Processes', link: `${p}/roles-and-processes` },
        { text: zh ? '运维手册' : 'Operations', link: `${p}/operations` },
        { text: zh ? '开发指南' : 'Development', link: `${p}/development` },
        { text: zh ? 'DeerFlow 集成' : 'DeerFlow Integration', link: `${p}/deerflow-integration` },
        { text: zh ? '外部平台集成规范' : 'Provider Integration Profile', link: `${p}/platform-integration-profile` },
      ],
    },
    {
      text: zh ? '源码与契约' : 'Repository & Contracts',
      items: [
        { text: 'GitHub Repository', link: 'https://github.com/shell-echo/sandbox' },
        { text: zh ? '架构决策记录 (ADR)' : 'Architecture Decisions (ADR)', link: 'https://github.com/shell-echo/sandbox/tree/main/docs/adr' },
        { text: zh ? '交互式工作台示例' : 'Interactive Workbench Demos', link: 'https://github.com/shell-echo/sandbox/blob/main/examples/demo/README.md' },
      ],
    },
  ]
}

function veronicaSidebar(prefix: '' | '/zh'): DefaultTheme.SidebarItem[] {
  const zh = prefix === '/zh'
  const p = `${prefix}/veronica`
  return [
    {
      text: zh ? '概览与入门' : 'Getting Started',
      items: [
        { text: zh ? '文档总览' : 'Overview', link: `${p}/` },
        { text: zh ? '快速入门' : 'Quickstart', link: `${p}/quickstart` },
        { text: zh ? '实机演示与示例' : 'Live Demos & Examples', link: `${p}/examples` },
        { text: zh ? '架构设计' : 'Architecture', link: `${p}/architecture` },
      ],
    },
    {
      text: zh ? '部署与审计验证' : 'Operations & Verification',
      items: [
        { text: zh ? '部署与运维指南' : 'Deployment & Operations', link: `${p}/deployment` },
        { text: zh ? '离线验证与审计' : 'Verification & Audit', link: `${p}/verification` },
      ],
    },
    {
      text: zh ? '规范与参考' : 'Reference',
      items: [
        { text: zh ? '项目术语表' : 'Terminology', link: `${p}/terminology` },
        { text: zh ? '演进路线图' : 'Roadmap', link: `${p}/roadmap` },
        { text: zh ? '参考标准与资料' : 'References', link: `${p}/references` },
      ],
    },
    {
      text: zh ? '源码仓库' : 'Repository',
      items: [
        { text: 'GitHub Repository', link: 'https://github.com/shell-echo/veronica' },
        { text: zh ? '项目状态 (STATUS)' : 'Project Status', link: 'https://github.com/shell-echo/veronica/blob/main/STATUS.md' },
        { text: zh ? '安全策略 (SECURITY)' : 'Security Policy', link: 'https://github.com/shell-echo/veronica/blob/main/SECURITY.md' },
      ],
    },
  ]
}

function browserClientSidebar(prefix: '' | '/zh'): DefaultTheme.SidebarItem[] {
  const zh = prefix === '/zh'
  const p = `${prefix}/browser-client`
  return [
    {
      text: zh ? '概览与开发' : 'Getting Started',
      items: [
        { text: zh ? '文档总览' : 'Overview', link: `${p}/` },
        { text: zh ? '应用与实例管理' : 'Applications', link: `${p}/applications` },
        { text: zh ? '开发指南' : 'Development', link: `${p}/development` },
        { text: zh ? '界面预览画廊' : 'Screenshot Gallery', link: `${p}/previews` },
      ],
    },
    {
      text: zh ? '扩展通信与 Browser Agent' : 'Extension & Browser Agent',
      items: [
        { text: zh ? '扩展通信协议与 SDK' : 'Extension Communication', link: `${p}/extension-communication` },
        { text: zh ? 'Browser Agent 能力层' : 'Browser Agent Capability', link: `${p}/browser-agent` },
        { text: zh ? 'Browser Agent 实机演示' : 'Browser Agent Demo', link: `${p}/demo` },
      ],
    },
    {
      text: zh ? '演进、测试与交付' : 'Lifecycle & Delivery',
      items: [
        { text: zh ? '框架刷新 (Reinit)' : 'Framework Refresh (Reinit)', link: `${p}/reinit` },
        { text: zh ? '下游升级指南' : 'Downstream Upgrades', link: `${p}/upgrading` },
        { text: zh ? '测试与 CI' : 'Testing & CI', link: `${p}/testing` },
        { text: zh ? '部署与交付' : 'Deployment & Delivery', link: `${p}/deployment` },
        { text: zh ? '依赖安全' : 'Dependency Security', link: `${p}/security` },
      ],
    },
    {
      text: zh ? '源码仓库' : 'Repository',
      items: [
        { text: 'GitHub Repository', link: 'https://github.com/shell-echo/browser-client-monorepo' },
        { text: 'CHANGELOG', link: 'https://github.com/shell-echo/browser-client-monorepo/blob/main/CHANGELOG.md' },
      ],
    },
  ]
}

export default defineConfig({
  title: 'shell-echo',
  description: 'Composable AI Agent Infrastructure — Sandbox, Veronica, and Browser Client',
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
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
        sidebar: {
          '/sandbox/': sandboxSidebar(''),
          '/veronica/': veronicaSidebar(''),
          '/browser-client/': browserClientSidebar(''),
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
        sidebar: {
          '/zh/sandbox/': sandboxSidebar('/zh'),
          '/zh/veronica/': veronicaSidebar('/zh'),
          '/zh/browser-client/': browserClientSidebar('/zh'),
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
