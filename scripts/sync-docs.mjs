#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS_DIR = path.join(ROOT, 'docs')
const PUBLIC_ASSETS_DIR = path.join(DOCS_DIR, 'public', 'assets')
const GENERATED_DIR = path.join(DOCS_DIR, '.vitepress', 'generated')
const CACHE_DIR = path.join(ROOT, '.cache', 'repos')

const args = new Set(process.argv.slice(2))
const FORCE_REMOTE = args.has('--remote') || process.env.SYNC_REMOTE === '1'
const FORCE_LOCAL = args.has('--local')

const ASSET_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.svg',
  '.avif',
  '.ico',
  '.mp4',
  '.webm',
  '.pdf',
])

const SKIPPED_DOC_DIRS = new Set(['adr', 'audits', 'qualification'])

const PROJECTS = [
  {
    id: 'sandbox',
    repo: 'shell-echo/sandbox',
    branch: 'main',
    localDir: path.resolve(ROOT, '../sandbox'),
    layout: 'suffix',
    logo: '/assets/sandbox/assets/logo.png',
    logoAlt: 'Sandbox logo',
    banner: {
      en: {
        tagline:
          'Zero-trust composable Linux sandboxes for coding, browsers, 30fps cloud desktops, and on-demand VS Code / Jupyter — Go, Python, TS SDKs & native MCP.',
        preview: '/assets/sandbox/assets/demos/workbench-demo.gif',
        previewAlt: 'Sandbox 6-scene interactive workbench walkthrough',
        quickstart: '/sandbox/quickstart',
        architecture: '/sandbox/architecture',
      },
      zh: {
        tagline:
          '面向 AI Agent 的零信任可组合 Linux 沙箱基础设施：代码执行、云浏览器、30fps 云桌面与按需 VS Code / Jupyter，原生支持 MCP 与 Go/Python/TS SDK。',
        preview: '/assets/sandbox/assets/demos/workbench-demo.zh-CN.gif',
        previewAlt: 'Sandbox 6 场景交互式工作台演示',
        quickstart: '/zh/sandbox/quickstart',
        architecture: '/zh/sandbox/architecture',
      },
    },
    sidebarGroups: [
      {
        title: { en: 'Getting Started', zh: '概览与入门' },
        items: [
          { slug: 'index', en: 'Overview', zh: '文档总览' },
          { slug: 'quickstart', en: '5-Minute Quickstart', zh: '5 分钟快速开始' },
          { slug: 'architecture', en: 'Architecture', zh: '系统架构' },
          { slug: 'benchmarks', en: 'Benchmarks', zh: '基准测试' },
        ],
      },
      {
        title: { en: 'Capabilities & Storage', zh: '核心能力与存储' },
        items: [
          { slug: 'composable-capabilities', en: 'Composable Capabilities', zh: '可组合能力层' },
          { slug: 'capability-plugin-standard', en: 'Capability Plugin Standard', zh: '能力插件标准' },
          { slug: 'pod-runtime', en: 'Pod Runtime & Extensions', zh: '多容器 Pod 运行时与扩展' },
          { slug: 'streaming-and-recording', en: 'Streaming & Recording', zh: '实时视频流与录制' },
          { slug: 'workspace-storage', en: 'Workspace Storage', zh: '工作区存储' },
        ],
      },
      {
        title: { en: 'Deployment & Runtimes', zh: '部署与运行时' },
        items: [
          { slug: 'deployment', en: 'Deployment Overview', zh: '部署概览' },
          { slug: 'docker', en: 'Docker', zh: 'Docker' },
          { slug: 'kubernetes', en: 'Kubernetes', zh: 'Kubernetes' },
          { slug: 'apple-container', en: 'Apple Container (macOS)', zh: 'Apple Container (macOS)' },
        ],
      },
      {
        title: { en: 'Security, Ops & Integrations', zh: '安全、运维与集成' },
        items: [
          { slug: 'fleet-console', en: 'Fleet Console (Optional)', zh: 'Fleet Console（可选运维台）' },
          { slug: 'security', en: 'Security', zh: '安全模型' },
          { slug: 'roles-and-processes', en: 'Roles & Processes', zh: '角色与进程' },
          { slug: 'operations', en: 'Operations', zh: '运维手册' },
          { slug: 'development', en: 'Development', zh: '开发指南' },
          { slug: 'deerflow-integration', en: 'DeerFlow Integration', zh: 'DeerFlow 集成' },
          {
            slug: 'platform-integration-profile',
            en: 'Provider Integration Profile',
            zh: '外部平台集成规范',
          },
        ],
      },
    ],
    repoLinks: {
      title: { en: 'Repository & Contracts', zh: '源码与契约' },
      items: [
        { en: 'GitHub Repository', zh: 'GitHub Repository', link: 'https://github.com/shell-echo/sandbox' },
        {
          en: 'Architecture Decisions (ADR)',
          zh: '架构决策记录 (ADR)',
          link: 'https://github.com/shell-echo/sandbox/tree/main/docs/adr',
        },
        {
          en: 'Interactive Workbench Demos',
          zh: '交互式工作台示例',
          link: 'https://github.com/shell-echo/sandbox/blob/main/examples/demo/README.md',
        },
        {
          en: 'Fleet Console Examples',
          zh: 'Fleet Console 示例',
          link: 'https://github.com/shell-echo/sandbox/blob/main/examples/fleet-console/README.md',
        },
        {
          en: 'Production Coding Onboarding',
          zh: '生产四角色 Coding 引导示例',
          link: 'https://github.com/shell-echo/sandbox/blob/main/examples/production-coding/README.md',
        },
      ],
    },
  },
  {
    id: 'veronica',
    repo: 'shell-echo/veronica',
    branch: 'main',
    localDir: path.resolve(ROOT, '../veronica'),
    layout: 'suffix',
    logo: '/assets/veronica/assets/logo.png',
    logoAlt: 'Veronica logo',
    banner: {
      en: {
        tagline:
          'Governed multi-tenant AI Agent execution platform & LLM gateway — Tenant RBAC, hard token-budget circuit breaking, OpenAI/MCP APIs, Web Studio, and offline Python/Go audit.',
        preview: '/assets/veronica/assets/studio-control-plane.png',
        previewAlt: 'Veronica Web Studio & Control Plane',
        quickstart: '/veronica/quickstart',
        architecture: '/veronica/architecture',
      },
      zh: {
        tagline:
          '受治理的多租户 AI Agent 执行平台与大模型网关：Tenant RBAC、硬预算熔断、OpenAI/MCP 开放协议、Web Studio 与 Python/Go 双语言离线防篡改审计。',
        preview: '/assets/veronica/assets/studio-control-plane.png',
        previewAlt: 'Veronica Web Studio 与控制面截图',
        quickstart: '/zh/veronica/quickstart',
        architecture: '/zh/veronica/architecture',
      },
    },
    sidebarGroups: [
      {
        title: { en: 'Getting Started', zh: '概览与入门' },
        items: [
          { slug: 'index', en: 'Overview', zh: '文档总览' },
          { slug: 'quickstart', en: 'Quickstart', zh: '快速入门' },
          { slug: 'examples', en: 'Live Demos & Examples', zh: '实机演示与示例' },
          { slug: 'architecture', en: 'Architecture', zh: '架构设计' },
        ],
      },
      {
        title: { en: 'Operations & Verification', zh: '部署与审计验证' },
        items: [
          { slug: 'deployment', en: 'Deployment & Operations', zh: '部署与运维指南' },
          { slug: 'verification', en: 'Verification & Audit', zh: '离线验证与审计' },
        ],
      },
      {
        title: { en: 'Reference', zh: '规范与参考' },
        items: [
          { slug: 'terminology', en: 'Terminology', zh: '项目术语表' },
          { slug: 'roadmap', en: 'Roadmap', zh: '演进路线图' },
          { slug: 'references', en: 'References', zh: '参考标准与资料' },
        ],
      },
    ],
    repoLinks: {
      title: { en: 'Repository', zh: '源码仓库' },
      items: [
        { en: 'GitHub Repository', zh: 'GitHub Repository', link: 'https://github.com/shell-echo/veronica' },
        {
          en: 'Project Status',
          zh: '项目状态 (STATUS)',
          link: 'https://github.com/shell-echo/veronica/blob/main/STATUS.md',
        },
        {
          en: 'Security Policy',
          zh: '安全策略 (SECURITY)',
          link: 'https://github.com/shell-echo/veronica/blob/main/SECURITY.md',
        },
      ],
    },
  },
  {
    id: 'browser-client',
    repo: 'shell-echo/browser-client-monorepo',
    branch: 'main',
    localDir: path.resolve(ROOT, '../browser-client'),
    layout: 'subdir',
    logo: '/assets/browser-client/assets/logo.png',
    logoAlt: 'Browser Client logo',
    banner: {
      en: {
        tagline:
          'TypeScript monorepo starter for Next.js web apps, React admin dashboards, and Chrome/Edge MV3 extensions — shared shadcn/ui, authorized Port SDK, Browser Agent capability layer, and recoverable framework refreshes.',
        preview: '/assets/browser-client/images/web-dark.png',
        previewAlt: 'Browser Client Web starter in dark mode',
        quickstart: '/browser-client/development',
        architecture: '/browser-client/browser-agent',
      },
      zh: {
        tagline:
          '集 Next.js Web 应用、React 管理后台与 Chrome/Edge MV3 扩展于一体的 TypeScript Monorepo 基座：共享 shadcn/ui、授权原生 Port 通信 SDK、Browser Agent 能力层与可恢复框架刷新。',
        preview: '/assets/browser-client/images/web-dark.png',
        previewAlt: 'Browser Client Web 深色模式预览',
        quickstart: '/zh/browser-client/development',
        architecture: '/zh/browser-client/browser-agent',
      },
    },
    sidebarGroups: [
      {
        title: { en: 'Getting Started', zh: '概览与开发' },
        items: [
          { slug: 'index', en: 'Overview', zh: '文档总览' },
          { slug: 'applications', en: 'Applications', zh: '应用与实例管理' },
          { slug: 'development', en: 'Development', zh: '开发指南' },
          { slug: 'previews', en: 'Screenshot Gallery', zh: '界面预览画廊' },
        ],
      },
      {
        title: { en: 'Extension & Browser Agent', zh: '扩展通信与 Browser Agent' },
        items: [
          { slug: 'extension-communication', en: 'Extension Communication', zh: '扩展通信协议与 SDK' },
          { slug: 'browser-agent', en: 'Browser Agent Capability', zh: 'Browser Agent 能力层' },
          { slug: 'demo', en: 'Browser Agent Demo', zh: 'Browser Agent 实机演示' },
        ],
      },
      {
        title: { en: 'Lifecycle & Delivery', zh: '演进、测试与交付' },
        items: [
          { slug: 'reinit', en: 'Framework Refresh (Reinit)', zh: '框架刷新 (Reinit)' },
          { slug: 'upgrading', en: 'Downstream Upgrades', zh: '下游升级指南' },
          { slug: 'testing', en: 'Testing & CI', zh: '测试与 CI' },
          { slug: 'deployment', en: 'Deployment & Delivery', zh: '部署与交付' },
          { slug: 'security', en: 'Dependency Security', zh: '依赖安全' },
        ],
      },
    ],
    repoLinks: {
      title: { en: 'Repository', zh: '源码仓库' },
      items: [
        {
          en: 'GitHub Repository',
          zh: 'GitHub Repository',
          link: 'https://github.com/shell-echo/browser-client-monorepo',
        },
        {
          en: 'CHANGELOG',
          zh: 'CHANGELOG',
          link: 'https://github.com/shell-echo/browser-client-monorepo/blob/main/CHANGELOG.md',
        },
      ],
    },
  },
]

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
}

function readGitMeta(repoRoot) {
  try {
    const out = execFileSync('git', ['-C', repoRoot, 'log', '-1', '--format=%H|%h|%cs'], {
      encoding: 'utf8',
    }).trim()
    const [sha, shortSha, date] = out.split('|')
    return { sha: sha || '', shortSha: shortSha || '', date: date || '' }
  } catch {
    return { sha: '', shortSha: '', date: '' }
  }
}

function resolveRepoCheckout(project) {
  if (!FORCE_REMOTE && fs.existsSync(path.join(project.localDir, 'docs'))) {
    console.log(`[sync] ${project.id}: using local checkout ${project.localDir}`)
    return project.localDir
  }
  if (FORCE_LOCAL) {
    throw new Error(`Local checkout not found for ${project.id}: ${project.localDir}`)
  }

  ensureDir(CACHE_DIR)
  const target = path.join(CACHE_DIR, project.id)
  const repoUrl = `https://github.com/${project.repo}.git`

  if (fs.existsSync(path.join(target, '.git'))) {
    console.log(`[sync] ${project.id}: updating cached clone ${repoUrl}`)
    execFileSync('git', ['-C', target, 'fetch', '--depth', '1', 'origin', project.branch], {
      stdio: 'inherit',
    })
    execFileSync('git', ['-C', target, 'reset', '--hard', `origin/${project.branch}`], {
      stdio: 'inherit',
    })
  } else {
    console.log(`[sync] ${project.id}: shallow cloning ${repoUrl}`)
    fs.rmSync(target, { recursive: true, force: true })
    execFileSync(
      'git',
      ['clone', '--depth', '1', '--branch', project.branch, repoUrl, target],
      { stdio: 'inherit' },
    )
  }
  return target
}

function collectMediaAssetsRecursive(dir, repoRoot) {
  const results = []
  if (!fs.existsSync(dir)) return results
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (SKIPPED_DOC_DIRS.has(entry.name)) continue
      results.push(...collectMediaAssetsRecursive(full, repoRoot))
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase()
      if (!ASSET_EXTENSIONS.has(ext)) continue
      results.push({
        full,
        repoRel: path.relative(repoRoot, full).split(path.sep).join('/'),
      })
    }
  }
  return results
}

function normalizeSlug(fileBaseName) {
  const lower = fileBaseName.toLowerCase()
  return lower === 'readme' ? 'index' : lower
}

function extractH1Title(markdown, fallbackSlug) {
  const m = markdown.match(/^#\s+(.+)$/m)
  if (m) {
    return m[1]
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, '')
      .trim()
  }
  return fallbackSlug
    .split('-')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ')
}

function discoverDocs(project, repoRoot) {
  const docsRoot = path.join(repoRoot, 'docs')
  const entries = []

  if (project.layout === 'suffix') {
    for (const item of fs.readdirSync(docsRoot, { withFileTypes: true })) {
      if (!item.isFile() || !item.name.endsWith('.md')) continue
      const repoRel = `docs/${item.name}`
      if (item.name.endsWith('.zh-CN.md')) {
        const base = item.name.slice(0, -'.zh-CN.md'.length)
        const slug = normalizeSlug(base)
        entries.push({
          lang: 'zh',
          slug,
          repoRel,
          sourceFull: path.join(docsRoot, item.name),
          destRel: `zh/${project.id}/${slug}.md`,
          destFull: path.join(DOCS_DIR, 'zh', project.id, `${slug}.md`),
          siteUrl: slug === 'index' ? `/zh/${project.id}/` : `/zh/${project.id}/${slug}`,
        })
      } else {
        const base = item.name.slice(0, -'.md'.length)
        const slug = normalizeSlug(base)
        entries.push({
          lang: 'en',
          slug,
          repoRel,
          sourceFull: path.join(docsRoot, item.name),
          destRel: `${project.id}/${slug}.md`,
          destFull: path.join(DOCS_DIR, project.id, `${slug}.md`),
          siteUrl: slug === 'index' ? `/${project.id}/` : `/${project.id}/${slug}`,
        })
      }
    }
  } else if (project.layout === 'subdir') {
    for (const item of fs.readdirSync(docsRoot, { withFileTypes: true })) {
      if (!item.isFile() || !item.name.endsWith('.md')) continue
      const base = item.name.slice(0, -'.md'.length)
      const slug = normalizeSlug(base)
      entries.push({
        lang: 'en',
        slug,
        repoRel: `docs/${item.name}`,
        sourceFull: path.join(docsRoot, item.name),
        destRel: `${project.id}/${slug}.md`,
        destFull: path.join(DOCS_DIR, project.id, `${slug}.md`),
        siteUrl: slug === 'index' ? `/${project.id}/` : `/${project.id}/${slug}`,
      })
    }
    const zhDir = path.join(docsRoot, 'zh-CN')
    if (fs.existsSync(zhDir)) {
      for (const item of fs.readdirSync(zhDir, { withFileTypes: true })) {
        if (!item.isFile() || !item.name.endsWith('.md')) continue
        const base = item.name.slice(0, -'.md'.length)
        const slug = normalizeSlug(base)
        entries.push({
          lang: 'zh',
          slug,
          repoRel: `docs/zh-CN/${item.name}`,
          sourceFull: path.join(zhDir, item.name),
          destRel: `zh/${project.id}/${slug}.md`,
          destFull: path.join(DOCS_DIR, 'zh', project.id, `${slug}.md`),
          siteUrl: slug === 'index' ? `/zh/${project.id}/` : `/zh/${project.id}/${slug}`,
        })
      }
    }
  }

  return entries
}

function copyAssets(project, repoRoot) {
  const assetMap = new Map()
  const destBase = path.join(PUBLIC_ASSETS_DIR, project.id)
  cleanDir(destBase)

  const docsRoot = path.join(repoRoot, 'docs')
  for (const f of collectMediaAssetsRecursive(docsRoot, repoRoot)) {
    const relUnderDocs = f.repoRel.replace(/^docs\//, '')
    const destFull = path.join(destBase, relUnderDocs)
    ensureDir(path.dirname(destFull))
    fs.copyFileSync(f.full, destFull)
    assetMap.set(f.repoRel, `/assets/${project.id}/${relUnderDocs}`)
  }

  return assetMap
}

function isExternalOrSpecial(rawUrl) {
  return (
    !rawUrl ||
    rawUrl.startsWith('#') ||
    rawUrl.startsWith('/') ||
    /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(rawUrl)
  )
}

function rewriteTarget(rawTarget, ctx) {
  const trimmed = rawTarget.trim()
  if (isExternalOrSpecial(trimmed)) return rawTarget

  const hashIdx = trimmed.indexOf('#')
  const queryIdx = trimmed.indexOf('?')
  let splitIdx = -1
  if (hashIdx !== -1 && queryIdx !== -1) splitIdx = Math.min(hashIdx, queryIdx)
  else splitIdx = Math.max(hashIdx, queryIdx)

  const relPart = splitIdx === -1 ? trimmed : trimmed.slice(0, splitIdx)
  const suffix = splitIdx === -1 ? '' : trimmed.slice(splitIdx)

  if (!relPart) return rawTarget

  const decodedRel = decodeURIComponent(relPart)
  const resolved = path.posix.normalize(path.posix.join(ctx.sourceDirPosix, decodedRel))
  const cleanResolved = resolved.replace(/\/$/, '')

  if (ctx.docMap.has(cleanResolved)) {
    return `${ctx.docMap.get(cleanResolved)}${suffix}`
  }
  if (ctx.assetMap.has(cleanResolved)) {
    return `${ctx.assetMap.get(cleanResolved)}${suffix}`
  }

  const localPath = path.join(ctx.repoRoot, cleanResolved)
  const isDir =
    trimmed.endsWith('/') ||
    (fs.existsSync(localPath) && fs.statSync(localPath).isDirectory())
  const kind = isDir ? 'tree' : 'blob'
  const encodedPath = cleanResolved
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/')
  return `https://github.com/${ctx.repo}/${kind}/${ctx.branch}/${encodedPath}${suffix}`
}

function findMatchingBracket(str, openIdx) {
  let depth = 0
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i]
    if (ch === '\\') {
      i++
      continue
    }
    if (ch === '`') {
      let ticks = 1
      while (str[i + ticks] === '`') ticks++
      const closeTick = str.indexOf('`'.repeat(ticks), i + ticks)
      if (closeTick !== -1) {
        i = closeTick + ticks - 1
        continue
      }
    }
    if (ch === '[') depth++
    else if (ch === ']') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function findMatchingParen(str, openIdx) {
  let depth = 0
  for (let i = openIdx; i < str.length; i++) {
    const ch = str[i]
    if (ch === '\\') {
      i++
      continue
    }
    if (ch === '(') depth++
    else if (ch === ')') {
      depth--
      if (depth === 0) return i
    }
  }
  return -1
}

function rewritePlainText(text, ctx) {
  let out = text
  out = out.replace(
    /^(\s*\[[^\]]+\]:\s*)(<[^>]+>|\S+)/gm,
    (match, prefix, target) => {
      const unwrapped =
        target.startsWith('<') && target.endsWith('>') ? target.slice(1, -1) : target
      const next = rewriteTarget(unwrapped, ctx)
      if (next === unwrapped) return match
      const wrapped = target.startsWith('<') ? `<${next}>` : next
      return `${prefix}${wrapped}`
    },
  )

  out = out.replace(
    /\b(href|src|poster)=("([^"]+)"|'([^']+)')/g,
    (match, attr, quoted, dbl, sgl) => {
      const val = dbl ?? sgl
      const next = rewriteTarget(val, ctx)
      if (next === val) return match
      const q = dbl !== undefined ? '"' : "'"
      return `${attr}=${q}${next}${q}`
    },
  )

  out = out.replace(/\{\{/g, '&#123;&#123;').replace(/\}\}/g, '&#125;&#125;')
  return out
}

function rewriteProseChunk(chunk, ctx) {
  let out = ''
  let plainStart = 0
  let i = 0

  const flushPlain = (end) => {
    if (end > plainStart) {
      out += rewritePlainText(chunk.slice(plainStart, end), ctx)
    }
  }

  while (i < chunk.length) {
    if (chunk[i] === '`') {
      let ticks = 1
      while (chunk[i + ticks] === '`') ticks++
      const closeTick = chunk.indexOf('`'.repeat(ticks), i + ticks)
      if (closeTick !== -1) {
        flushPlain(i)
        out += chunk.slice(i, closeTick + ticks)
        i = closeTick + ticks
        plainStart = i
        continue
      }
    }

    const isImage = chunk[i] === '!' && chunk[i + 1] === '['
    const isLink = chunk[i] === '['
    if (isImage || isLink) {
      const bracketStart = isImage ? i + 1 : i
      const bracketEnd = findMatchingBracket(chunk, bracketStart)
      if (bracketEnd !== -1 && chunk[bracketEnd + 1] === '(') {
        const parenEnd = findMatchingParen(chunk, bracketEnd + 1)
        if (parenEnd !== -1) {
          flushPlain(i)
          const prefix = isImage ? '!' : ''
          const innerLabel = chunk.slice(bracketStart + 1, bracketEnd)
          const rewrittenLabel = rewriteProseChunk(innerLabel, ctx)
          const rawInsideParen = chunk.slice(bracketEnd + 2, parenEnd)
          const targetMatch = rawInsideParen.match(/^(\s*)(<[^>]+>|[^\s]+)([\s\S]*)$/)
          let rewrittenParen = rawInsideParen
          if (targetMatch) {
            const [, leading, target, rest] = targetMatch
            const unwrapped =
              target.startsWith('<') && target.endsWith('>') ? target.slice(1, -1) : target
            const next = rewriteTarget(unwrapped, ctx)
            if (next !== unwrapped) {
              const wrapped = target.startsWith('<') ? `<${next}>` : next
              rewrittenParen = `${leading}${wrapped}${rest}`
            }
          }
          out += `${prefix}[${rewrittenLabel}](${rewrittenParen})`
          i = parenEnd + 1
          plainStart = i
          continue
        }
      }
    }

    i++
  }

  flushPlain(chunk.length)
  return out
}

function rewriteMarkdown(content, ctx) {
  const lines = content.split(/\r?\n/)
  const out = []
  let inFence = false
  let fenceChar = ''
  let fenceLen = 0
  let proseBuf = []

  const flushProse = () => {
    if (proseBuf.length > 0) {
      out.push(rewriteProseChunk(proseBuf.join('\n'), ctx))
      proseBuf = []
    }
  }

  for (const line of lines) {
    const fenceMatch = line.match(/^(\s*)(`{3,}|~{3,})/)
    if (!inFence && fenceMatch) {
      flushProse()
      inFence = true
      fenceChar = fenceMatch[2][0]
      fenceLen = fenceMatch[2].length
      out.push(line)
    } else if (inFence) {
      out.push(line)
      const closeRe = new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`)
      if (closeRe.test(line)) {
        inFence = false
      }
    } else {
      proseBuf.push(line)
    }
  }
  flushProse()

  return out.join('\n')
}

function buildIndexBanner(project, lang, gitMeta) {
  const b = project.banner[lang]
  const zh = lang === 'zh'
  const repoUrl = `https://github.com/${project.repo}`
  const commitUrl = gitMeta.sha ? `${repoUrl}/commit/${gitMeta.sha}` : repoUrl
  const syncBadge = gitMeta.shortSha
    ? `      <div class="se-sync-meta"><span>${zh ? '自动同步自' : 'Synced from'}</span> <a href="${commitUrl}" target="_blank" rel="noreferrer"><code>${project.branch}@${gitMeta.shortSha}</code></a>${gitMeta.date ? `<span>· ${gitMeta.date}</span>` : ''}</div>`
    : ''
  const logoHtml = project.logo
    ? `    <div class="se-project-banner-logo"><img src="${project.logo}" alt="${project.logoAlt || project.id}" /></div>`
    : ''

  return [
    '<div class="se-project-banner">',
    '  <div class="se-project-banner-inner">',
    logoHtml,
    '    <div class="se-project-banner-content">',
    `      <p style="margin:0;color:var(--vp-c-text-2);line-height:1.65;">${b.tagline}</p>`,
    syncBadge,
    '      <div class="se-project-banner-links">',
    `        <a class="se-btn-primary" href="${b.quickstart}">${zh ? '快速开始' : 'Quickstart'}</a>`,
    `        <a class="se-btn-secondary" href="${b.architecture}">${zh ? '架构与设计' : 'Architecture'}</a>`,
    `        <a class="se-btn-secondary" href="${repoUrl}" target="_blank" rel="noreferrer">GitHub ↗</a>`,
    '      </div>',
    '    </div>',
    '  </div>',
    '</div>',
    '',
    `<p><img src="${b.preview}" alt="${b.previewAlt}" style="border-radius:12px;border:1px solid var(--vp-c-divider);width:100%;" /></p>`,
    '',
  ]
    .filter((line) => line !== '')
    .join('\n')
}

function injectFrontmatterEditUrl(markdown, editUrl) {
  const fmMatch = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (fmMatch) {
    const body = markdown.slice(fmMatch[0].length)
    return `---\n${fmMatch[1]}\neditUrl: ${JSON.stringify(editUrl)}\n---\n${body}`
  }
  return `---\neditUrl: ${JSON.stringify(editUrl)}\n---\n\n${markdown}`
}

function injectBannerAfterH1(markdown, bannerHtml) {
  const lines = markdown.split('\n')
  const h1Index = lines.findIndex((l) => /^#\s+/.test(l))
  if (h1Index === -1) {
    return `${bannerHtml}\n\n${markdown}`
  }
  lines.splice(h1Index + 1, 0, '', bannerHtml)
  return lines.join('\n')
}

function buildDynamicSidebar(project, lang, docEntries) {
  const bySlug = new Map()
  for (const entry of docEntries) {
    if (entry.lang === lang) bySlug.set(entry.slug, entry)
  }

  const seen = new Set()
  const groups = []

  for (const group of project.sidebarGroups) {
    const items = []
    for (const item of group.items) {
      const entry = bySlug.get(item.slug)
      if (!entry) continue
      seen.add(item.slug)
      items.push({
        text: item[lang],
        link: entry.siteUrl,
      })
    }
    if (items.length > 0) {
      groups.push({
        text: group.title[lang],
        items,
      })
    }
  }

  // Auto-discover any newly added upstream docs not listed in curated sidebarGroups
  const discovered = []
  for (const [slug, entry] of bySlug.entries()) {
    if (seen.has(slug)) continue
    discovered.push({
      slug,
      text: entry.title,
      link: entry.siteUrl,
    })
  }
  discovered.sort((a, b) => a.slug.localeCompare(b.slug))

  if (discovered.length > 0) {
    groups.push({
      text: lang === 'zh' ? '更多文档' : 'More Guides',
      items: discovered.map(({ text, link }) => ({ text, link })),
    })
  }

  // Append upstream repo links
  groups.push({
    text: project.repoLinks.title[lang],
    items: project.repoLinks.items.map((item) => ({
      text: item[lang],
      link: item.link,
    })),
  })

  return groups
}

function syncProject(project, syncMeta, sidebars) {
  const repoRoot = resolveRepoCheckout(project)
  const gitMeta = readGitMeta(repoRoot)
  const docEntries = discoverDocs(project, repoRoot)
  const assetMap = copyAssets(project, repoRoot)

  const docMap = new Map()
  for (const entry of docEntries) {
    docMap.set(entry.repoRel, entry.siteUrl)
  }

  cleanDir(path.join(DOCS_DIR, project.id))
  cleanDir(path.join(DOCS_DIR, 'zh', project.id))

  for (const entry of docEntries) {
    const raw = fs.readFileSync(entry.sourceFull, 'utf8')
    entry.title = extractH1Title(raw, entry.slug)

    const sourceDirPosix = path.posix.dirname(entry.repoRel)
    let rewritten = rewriteMarkdown(raw, {
      repo: project.repo,
      branch: project.branch,
      repoRoot,
      sourceDirPosix,
      docMap,
      assetMap,
    })

    if (entry.slug === 'index') {
      rewritten = injectBannerAfterH1(rewritten, buildIndexBanner(project, entry.lang, gitMeta))
    }

    const editUrl = `https://github.com/${project.repo}/edit/${project.branch}/${entry.repoRel}`
    rewritten = injectFrontmatterEditUrl(rewritten, editUrl)

    ensureDir(path.dirname(entry.destFull))
    fs.writeFileSync(entry.destFull, rewritten, 'utf8')

    syncMeta.pages[entry.destRel] = {
      project: project.id,
      repo: project.repo,
      branch: project.branch,
      repoRel: entry.repoRel,
      editUrl,
      blobUrl: `https://github.com/${project.repo}/blob/${project.branch}/${entry.repoRel}`,
      sha: gitMeta.sha,
      shortSha: gitMeta.shortSha,
      date: gitMeta.date,
    }
  }

  sidebars.en[`/${project.id}/`] = buildDynamicSidebar(project, 'en', docEntries)
  sidebars.zh[`/zh/${project.id}/`] = buildDynamicSidebar(project, 'zh', docEntries)

  syncMeta.projects[project.id] = {
    repo: project.repo,
    branch: project.branch,
    sha: gitMeta.sha,
    shortSha: gitMeta.shortSha,
    date: gitMeta.date,
    docCount: docEntries.length,
    assetCount: assetMap.size,
  }
  syncMeta.totalDocs += docEntries.length
  syncMeta.totalAssets += assetMap.size

  console.log(
    `[sync] ${project.id} (${project.branch}@${gitMeta.shortSha || 'unknown'}): synced ${docEntries.length} docs and ${assetMap.size} assets`,
  )
}

const syncMeta = {
  generatedAt: new Date().toISOString(),
  totalDocs: 0,
  totalAssets: 0,
  projects: {},
  pages: {},
}

const sidebars = {
  en: {},
  zh: {},
}

for (const project of PROJECTS) {
  syncProject(project, syncMeta, sidebars)
}

ensureDir(GENERATED_DIR)
fs.writeFileSync(path.join(GENERATED_DIR, 'sidebars.json'), JSON.stringify(sidebars, null, 2))
fs.writeFileSync(path.join(GENERATED_DIR, 'sync-meta.json'), JSON.stringify(syncMeta, null, 2))

// Publish lightweight upstream SHA manifest at /sync-meta.json for CI change-detection
const publicManifest = {
  generatedAt: syncMeta.generatedAt,
  totalDocs: syncMeta.totalDocs,
  totalAssets: syncMeta.totalAssets,
  projects: syncMeta.projects,
}
fs.writeFileSync(
  path.join(DOCS_DIR, 'public', 'sync-meta.json'),
  JSON.stringify(publicManifest, null, 2),
)

console.log(
  `[sync] Generated dynamic sidebars and sync metadata (${syncMeta.totalDocs} docs, ${syncMeta.totalAssets} assets).`,
)
