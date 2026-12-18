<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  lang: 'en' | 'zh'
}>()

interface ProjectCard {
  title: string
  role: string
  description: string
  image: string
  imageAlt: string
  tags: string[]
  docsLink: string
  docsLabel: string
  secondaryLink: string
  secondaryLabel: string
  github: string
}

interface StackLayer {
  step: string
  title: string
  description: string
}

const content = computed(() => {
  if (props.lang === 'zh') {
    return {
      projectsEyebrow: '开源项目矩阵',
      projectsTitle: '三套核心系统，构成完整基础设施栈',
      projectsSubtitle:
        '全部采用 MIT 协议开源、支持自托管部署与严格契约边界，既可独立落地，也可无缝协同组合。',
      projects: [
        {
          title: 'Sandbox',
          role: '执行沙箱层',
          description:
            '面向 AI Agent 的零信任可组合 Linux 沙箱，支持代码终端、云浏览器、30fps XFCE 云桌面、按需 VS Code / Jupyter 与同屏人工接管。',
          image: '/assets/sandbox/assets/demos/workbench-demo.zh-CN.gif',
          imageAlt: 'Sandbox 6 场景交互式工作台演示',
          tags: ['Go 1.26+', 'Docker · K8s · Apple', 'MCP 原生', 'Go / Py / TS SDK'],
          docsLink: '/zh/sandbox/',
          docsLabel: '阅读文档',
          secondaryLink: '/zh/sandbox/quickstart',
          secondaryLabel: '快速开始',
          github: 'https://github.com/shell-echo/sandbox',
        },
        {
          title: 'Veronica',
          role: '治理与运行控制面',
          description:
            '受治理的多租户 AI Agent 执行平台与大模型网关，提供 Tenant RBAC、硬预算熔断、OpenAI/MCP 协议、Web Studio 与 Python/Go 双语言离线审计。',
          image: '/assets/veronica/assets/studio-control-plane.png',
          imageAlt: 'Veronica Web Studio 与控制面截图',
          tags: ['Python 3.14+', 'Go Witness', 'PostgreSQL 18', 'Next.js Studio'],
          docsLink: '/zh/veronica/',
          docsLabel: '阅读文档',
          secondaryLink: '/zh/veronica/quickstart',
          secondaryLabel: '快速开始',
          github: 'https://github.com/shell-echo/veronica',
        },
        {
          title: 'Browser Client',
          role: '客户端与扩展交互层',
          description:
            'Next.js Web、React 管理后台与 Chrome/Edge MV3 扩展一体化 TypeScript Monorepo，内置授权原生 Port SDK、Browser Agent 能力层与框架刷新机制。',
          image: '/assets/browser-client/images/web-dark.png',
          imageAlt: 'Browser Client Web 深色模式预览',
          tags: ['TypeScript', 'Next.js · Vite', 'MV3 扩展', 'shadcn/ui'],
          docsLink: '/zh/browser-client/',
          docsLabel: '阅读文档',
          secondaryLink: '/zh/browser-client/browser-agent',
          secondaryLabel: 'Browser Agent',
          github: 'https://github.com/shell-echo/browser-client-monorepo',
        },
      ] as ProjectCard[],
      stackEyebrow: '分层架构',
      stackTitle: '三层解耦，按需组合',
      stackSubtitle: '在客户端交互、Agent 治理与底层隔离算力之间建立清晰的权限与协议边界。',
      stack: [
        {
          step: '01 · 客户端与扩展层',
          title: 'Browser Client',
          description:
            '在一个 pnpm 工作区中统一交付 Web、管理后台与 MV3 浏览器扩展，通过文档级授权与有界浏览器动作安全连接 Agent。',
        },
        {
          step: '02 · 治理与控制面',
          title: 'Veronica',
          description:
            '负责多租户隔离、RBAC、原子 Token 预算预留、HITL 工具审批、OpenAI/MCP 协议网关，以及跨语言离线防篡改审计链。',
        },
        {
          step: '03 · 零信任执行层',
          title: 'Sandbox',
          description:
            '通过契约锁定的 Provider API 按需拉起隔离编码容器、云浏览器、30fps 桌面与 VS Code / Jupyter，并支持毫秒级 403 权限吊销。',
        },
      ] as StackLayer[],
    }
  }

  return {
    projectsEyebrow: 'Projects',
    projectsTitle: 'Three Focused Systems, One Cohesive Stack',
    projectsSubtitle:
      'Each repository is self-hosted, MIT-licensed, contract-driven, and usable standalone or composed together.',
    projects: [
      {
        title: 'Sandbox',
        role: 'Execution Layer',
        description:
          'Zero-trust composable Linux sandboxes for coding, cloud browsers, 30fps XFCE desktops, and on-demand VS Code / Jupyter with same-screen human takeover.',
        image: '/assets/sandbox/assets/demos/workbench-demo.gif',
        imageAlt: 'Sandbox 6-scene interactive workbench demo',
        tags: ['Go 1.26+', 'Docker · K8s · Apple', 'MCP Native', 'Go / Py / TS SDK'],
        docsLink: '/sandbox/',
        docsLabel: 'Read Docs',
        secondaryLink: '/sandbox/quickstart',
        secondaryLabel: 'Quickstart',
        github: 'https://github.com/shell-echo/sandbox',
      },
      {
        title: 'Veronica',
        role: 'Governance & Runtime',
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
      },
      {
        title: 'Browser Client',
        role: 'Client & Agent Surface',
        description:
          'TypeScript monorepo starter for Next.js web apps, React admin dashboards, and Chrome/Edge MV3 extensions with permissioned Port SDK and Browser Agent capabilities.',
        image: '/assets/browser-client/images/web-dark.png',
        imageAlt: 'Browser Client Web starter in dark mode',
        tags: ['TypeScript', 'Next.js · Vite', 'MV3 Extension', 'shadcn/ui'],
        docsLink: '/browser-client/',
        docsLabel: 'Read Docs',
        secondaryLink: '/browser-client/browser-agent',
        secondaryLabel: 'Browser Agent',
        github: 'https://github.com/shell-echo/browser-client-monorepo',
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
          'Runs isolated coding shells, cloud Chrome, 30fps desktops, and on-demand VS Code / Jupyter via contract-locked Provider APIs and instant revocation.',
      },
    ] as StackLayer[],
  }
})
</script>

<template>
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
            <h3 class="se-project-title">{{ proj.title }}</h3>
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

  <section class="se-section" style="margin-bottom: 4rem;">
    <div class="se-section-header">
      <span class="se-eyebrow">{{ content.stackEyebrow }}</span>
      <h2>{{ content.stackTitle }}</h2>
      <p>{{ content.stackSubtitle }}</p>
    </div>

    <div class="se-stack-grid">
      <div v-for="layer in content.stack" :key="layer.title" class="se-stack-item">
        <div class="se-stack-step">{{ layer.step }}</div>
        <h3>{{ layer.title }}</h3>
        <p>{{ layer.description }}</p>
      </div>
    </div>
  </section>
</template>
