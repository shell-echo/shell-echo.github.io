<script setup lang="ts">
import { computed } from 'vue'
import syncMeta from '../generated/sync-meta.json'

const totalDocs = syncMeta.totalDocs || 78

const props = defineProps<{
  lang: 'en' | 'zh'
}>()

interface ProjectCard {
  title: string
  role: string
  logo?: string
  description: string
  image: string
  imageAlt: string
  tags: string[]
  docsLink: string
  docsLabel: string
  secondaryLink: string
  secondaryLabel: string
  github: string
  stack: string
  protocols: string
}

interface StackLayer {
  step: string
  title: string
  description: string
}

const content = computed(() => {
  if (props.lang === 'zh') {
    return {
      pill: '开源 AI Agent 与浏览器基础设施 · MIT',
      heroTitle: '面向生产级 Agent 的可组合基础设施',
      heroSubtitle:
        '围绕零信任沙箱、多租户治理控制面与授权浏览器扩展构建的三套独立开源系统——严格契约边界、全自托管、中英双语文档同步。',
      primaryCta: { label: '开始阅读 Sandbox', link: '/zh/sandbox/' },
      secondaryCtas: [
        { label: 'Veronica 文档', link: '/zh/veronica/' },
        { label: 'Browser Client', link: '/zh/browser-client/' },
      ],
      githubLabel: 'GitHub ↗',
      metaItems: ['3 个开源仓库', `${totalDocs} 篇中英文档`, 'MIT 协议', '上游变动自动同步'],
      projectsEyebrow: 'Projects',
      projectsTitle: '三套核心系统',
      projectsSubtitle: '每个项目均可独立部署运行，也可按契约边界自由组合为完整的端到端 Agent 平台。',
      projects: [
        {
          title: 'Sandbox',
          role: '执行沙箱层',
          logo: '/assets/sandbox/assets/logo.png',
          description:
            '零信任可组合 Linux 沙箱，支持代码终端、云浏览器、30fps XFCE 云桌面、按需 VS Code / Jupyter 与同屏人工接管。',
          image: '/assets/sandbox/assets/demos/workbench-demo.zh-CN.gif',
          imageAlt: 'Sandbox 6 场景交互式工作台演示',
          tags: ['Go 1.26+', 'Docker · K8s · Apple', 'MCP', 'Go / Py / TS SDK'],
          docsLink: '/zh/sandbox/',
          docsLabel: '阅读文档',
          secondaryLink: '/zh/sandbox/quickstart',
          secondaryLabel: '快速开始',
          github: 'https://github.com/shell-echo/sandbox',
          stack: 'Go 1.26+ · Docker / K8s / Apple',
          protocols: 'Provider API · MCP · WebRTC · UDS',
        },
        {
          title: 'Veronica',
          role: '治理与控制面',
          logo: '/assets/veronica/assets/logo.png',
          description:
            '多租户 AI Agent 执行平台与大模型网关，提供 Tenant RBAC、硬预算熔断、OpenAI/MCP 协议、Web Studio 与 Python/Go 离线审计。',
          image: '/assets/veronica/assets/studio-control-plane.png',
          imageAlt: 'Veronica Web Studio 与控制面截图',
          tags: ['Python 3.14+', 'Go Witness', 'PostgreSQL 18', 'Next.js Studio'],
          docsLink: '/zh/veronica/',
          docsLabel: '阅读文档',
          secondaryLink: '/zh/veronica/quickstart',
          secondaryLabel: '快速开始',
          github: 'https://github.com/shell-echo/veronica',
          stack: 'Python 3.14+ · Go · PostgreSQL 18',
          protocols: 'OpenAI · MCP · OIDC PKCE · Ed25519',
        },
        {
          title: 'Browser Client',
          role: '客户端与扩展层',
          logo: '/assets/browser-client/assets/logo.png',
          description:
            'Next.js Web、React 管理后台与 Chrome/Edge MV3 扩展一体化 TypeScript Monorepo，内置授权 Port SDK 与 Browser Agent 能力层。',
          image: '/assets/browser-client/images/web-dark.png',
          imageAlt: 'Browser Client Web 深色模式预览',
          tags: ['TypeScript', 'Next.js · Vite', 'MV3 扩展', 'shadcn/ui'],
          docsLink: '/zh/browser-client/',
          docsLabel: '阅读文档',
          secondaryLink: '/zh/browser-client/browser-agent',
          secondaryLabel: 'Agent 能力',
          github: 'https://github.com/shell-echo/browser-client-monorepo',
          stack: 'TypeScript · Next.js · Vite · MV3',
          protocols: 'Chrome Native Ports · Browser Agent',
        },
      ] as ProjectCard[],
      stackEyebrow: 'Architecture',
      stackTitle: '三层解耦，按需组合',
      stackSubtitle: '在客户端交互、Agent 治理与底层隔离算力之间建立清晰的权限与协议边界。',
      stack: [
        {
          step: '01 · Client Surface',
          title: 'Browser Client',
          description:
            '在一个 pnpm 工作区中统一交付 Web、管理后台与 MV3 浏览器扩展，通过文档级授权与有界浏览器动作安全连接 Agent。',
        },
        {
          step: '02 · Governance Plane',
          title: 'Veronica',
          description:
            '负责多租户隔离、RBAC、原子 Token 预算预留、HITL 工具审批、OpenAI/MCP 协议网关，以及跨语言离线防篡改审计链。',
        },
        {
          step: '03 · Execution Plane',
          title: 'Sandbox',
          description:
            '通过契约锁定的 Provider API 按需拉起隔离编码容器、云浏览器、30fps 桌面与 VS Code / Jupyter，并支持毫秒级 403 权限吊销。',
        },
      ] as StackLayer[],
      tableEyebrow: 'Overview',
      tableTitle: '项目速览',
      tableCols: {
        project: '项目',
        layer: '定位',
        stack: '核心技术栈',
        protocols: '关键协议与接口',
        links: '入口',
      },
      docsText: '文档',
    }
  }

  return {
    pill: 'Open-Source AI Agent & Browser Infrastructure · MIT',
    heroTitle: 'Composable Infrastructure for Production AI Agents',
    heroSubtitle:
      'Three self-hosted, contract-driven open-source systems covering isolated Linux sandboxes, governed multi-tenant agent execution, and authorized browser-client foundations.',
    primaryCta: { label: 'Explore Sandbox', link: '/sandbox/' },
    secondaryCtas: [
      { label: 'Veronica Docs', link: '/veronica/' },
      { label: 'Browser Client', link: '/browser-client/' },
    ],
    githubLabel: 'GitHub ↗',
    metaItems: ['3 Repositories', `${totalDocs} Bilingual Docs`, 'MIT License', 'Auto-Synced with Upstream'],
    projectsEyebrow: 'Projects',
    projectsTitle: 'Three Focused Systems',
    projectsSubtitle:
      'Deploy each repository standalone or compose all three behind crisp protocol and security boundaries.',
    projects: [
      {
        title: 'Sandbox',
        role: 'Execution Layer',
        logo: '/assets/sandbox/assets/logo.png',
        description:
          'Zero-trust composable Linux sandboxes for coding, cloud browsers, 30fps XFCE desktops, and on-demand VS Code / Jupyter with same-screen human takeover.',
        image: '/assets/sandbox/assets/demos/workbench-demo.gif',
        imageAlt: 'Sandbox 6-scene interactive workbench demo',
        tags: ['Go 1.26+', 'Docker · K8s · Apple', 'MCP', 'Go / Py / TS SDK'],
        docsLink: '/sandbox/',
        docsLabel: 'Read Docs',
        secondaryLink: '/sandbox/quickstart',
        secondaryLabel: 'Quickstart',
        github: 'https://github.com/shell-echo/sandbox',
        stack: 'Go 1.26+ · Docker / K8s / Apple',
        protocols: 'Provider API · MCP · WebRTC · UDS',
      },
      {
        title: 'Veronica',
        role: 'Governance Plane',
        logo: '/assets/veronica/assets/logo.png',
        description:
          'Governed multi-tenant AI Agent runtime and LLM gateway with Tenant RBAC, hard token-budget circuit breaking, OpenAI/MCP APIs, Web Studio, and offline Python/Go audit.',
        image: '/assets/veronica/assets/studio-control-plane.png',
        imageAlt: 'Veronica Web Studio and Control Plane',
        tags: ['Python 3.14+', 'Go Witness', 'PostgreSQL 18', 'Next.js Studio'],
        docsLink: '/veronica/',
        docsLabel: 'Read Docs',
        secondaryLink: '/veronica/quickstart',
        secondaryLabel: 'Quickstart',
        github: 'https://github.com/shell-echo/veronica',
        stack: 'Python 3.14+ · Go · PostgreSQL 18',
        protocols: 'OpenAI · MCP · OIDC PKCE · Ed25519',
      },
      {
        title: 'Browser Client',
        role: 'Client Surface',
        logo: '/assets/browser-client/assets/logo.png',
        description:
          'TypeScript monorepo starter for Next.js web apps, React admin dashboards, and Chrome/Edge MV3 extensions with permissioned Port SDK and Browser Agent capabilities.',
        image: '/assets/browser-client/images/web-dark.png',
        imageAlt: 'Browser Client Web starter in dark mode',
        tags: ['TypeScript', 'Next.js · Vite', 'MV3 Extension', 'shadcn/ui'],
        docsLink: '/browser-client/',
        docsLabel: 'Read Docs',
        secondaryLink: '/browser-client/browser-agent',
        secondaryLabel: 'Agent Layer',
        github: 'https://github.com/shell-echo/browser-client-monorepo',
        stack: 'TypeScript · Next.js · Vite · MV3',
        protocols: 'Chrome Native Ports · Browser Agent',
      },
    ] as ProjectCard[],
    stackEyebrow: 'Architecture',
    stackTitle: 'How the Stack Fits Together',
    stackSubtitle:
      'Clear security and protocol boundaries across client interaction, agent governance, and isolated compute.',
    stack: [
      {
        step: '01 · Client Surface',
        title: 'Browser Client',
        description:
          'Delivers Web, Admin, and Chrome/Edge MV3 extensions from one pnpm workspace, exposing document-scoped grants and bounded browser actions to agents.',
      },
      {
        step: '02 · Governance Plane',
        title: 'Veronica',
        description:
          'Enforces tenant isolation, RBAC, atomic budget reservations, HITL approvals, OpenAI/MCP protocols, and independent cross-language tamper-evident audit chains.',
      },
      {
        step: '03 · Execution Plane',
        title: 'Sandbox',
        description:
          'Runs isolated coding shells, cloud Chrome, 30fps desktops, and on-demand VS Code / Jupyter via contract-locked Provider APIs and instant 403 revocation.',
      },
    ] as StackLayer[],
    tableEyebrow: 'Overview',
    tableTitle: 'At a Glance',
    tableCols: {
      project: 'Project',
      layer: 'Layer',
      stack: 'Core Stack',
      protocols: 'Protocols & Interfaces',
      links: 'Links',
    },
    docsText: 'Docs',
  }
})
</script>

<template>
  <div class="se-home">
    <!-- Hero -->
    <div class="se-hero-wrap">
      <section class="se-hero">
        <div>
          <div class="se-hero-pill">
            <span class="se-hero-dot" aria-hidden="true" />
            <span>{{ content.pill }}</span>
          </div>
          <h1 class="se-hero-title">{{ content.heroTitle }}</h1>
          <p class="se-hero-subtitle">{{ content.heroSubtitle }}</p>
          <div class="se-hero-actions">
            <a class="se-btn-primary se-btn-lg" :href="content.primaryCta.link">
              {{ content.primaryCta.label }}
            </a>
            <a
              v-for="cta in content.secondaryCtas"
              :key="cta.link"
              class="se-btn-secondary se-btn-lg"
              :href="cta.link"
            >
              {{ cta.label }}
            </a>
            <a
              class="se-btn-ghost se-btn-lg"
              href="https://github.com/shell-echo"
              target="_blank"
              rel="noreferrer"
            >
              {{ content.githubLabel }}
            </a>
          </div>
          <div class="se-hero-meta">
            <span v-for="item in content.metaItems" :key="item">{{ item }}</span>
          </div>
        </div>

        <div class="se-hero-visual">
          <div class="se-logo-stage">
            <img src="/logo.png" alt="shell-echo emblem" />
          </div>
        </div>
      </section>
    </div>

    <!-- Projects -->
    <section class="se-section">
      <div class="se-section-header">
        <span class="se-eyebrow">{{ content.projectsEyebrow }}</span>
        <h2>{{ content.projectsTitle }}</h2>
        <p>{{ content.projectsSubtitle }}</p>
      </div>

      <div class="se-project-grid">
        <article v-for="proj in content.projects" :key="proj.title" class="se-project-card">
          <div class="se-project-media">
            <img :src="proj.image" :alt="proj.imageAlt" />
          </div>
          <div class="se-project-body">
            <div class="se-project-top">
              <div class="se-project-heading">
                <img
                  v-if="proj.logo"
                  class="se-project-logo"
                  :src="proj.logo"
                  :alt="`${proj.title} logo`"
                />
                <h3 class="se-project-title">{{ proj.title }}</h3>
              </div>
              <span class="se-project-role">{{ proj.role }}</span>
            </div>
            <p class="se-project-desc">{{ proj.description }}</p>
            <div class="se-project-tags">
              <span v-for="tag in proj.tags" :key="tag" class="se-tag">{{ tag }}</span>
            </div>
            <div class="se-project-actions">
              <a class="se-btn-primary" :href="proj.docsLink">{{ proj.docsLabel }}</a>
              <a class="se-btn-secondary" :href="proj.secondaryLink">{{ proj.secondaryLabel }}</a>
              <a class="se-btn-secondary" :href="proj.github" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Architecture -->
    <section class="se-section">
      <div class="se-section-header">
        <span class="se-eyebrow">{{ content.stackEyebrow }}</span>
        <h2>{{ content.stackTitle }}</h2>
        <p>{{ content.stackSubtitle }}</p>
      </div>

      <div class="se-stack-grid">
        <div v-for="layer in content.stack" :key="layer.title" class="se-stack-item">
          <span class="se-stack-step">{{ layer.step }}</span>
          <h3>{{ layer.title }}</h3>
          <p>{{ layer.description }}</p>
        </div>
      </div>
    </section>

    <!-- At a Glance Table -->
    <section class="se-section" style="padding-bottom: 4.5rem;">
      <div class="se-section-header">
        <span class="se-eyebrow">{{ content.tableEyebrow }}</span>
        <h2>{{ content.tableTitle }}</h2>
      </div>

      <div class="se-table-wrap">
        <table class="se-table">
          <thead>
            <tr>
              <th>{{ content.tableCols.project }}</th>
              <th>{{ content.tableCols.layer }}</th>
              <th>{{ content.tableCols.stack }}</th>
              <th>{{ content.tableCols.protocols }}</th>
              <th>{{ content.tableCols.links }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="proj in content.projects" :key="proj.title">
              <td>
                <div class="se-table-project">
                  <img
                    v-if="proj.logo"
                    class="se-table-logo"
                    :src="proj.logo"
                    :alt="`${proj.title} logo`"
                  />
                  <strong>{{ proj.title }}</strong>
                </div>
              </td>
              <td class="se-table-muted">{{ proj.role }}</td>
              <td class="se-table-mono se-table-muted">{{ proj.stack }}</td>
              <td class="se-table-mono se-table-muted">{{ proj.protocols }}</td>
              <td style="white-space: nowrap;">
                <a class="se-table-link" :href="proj.docsLink">{{ content.docsText }}</a>
                <span class="se-table-muted"> · </span>
                <a class="se-table-link" :href="proj.github" target="_blank" rel="noreferrer">GitHub ↗</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
