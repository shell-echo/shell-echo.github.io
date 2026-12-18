#!/usr/bin/env node
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS_DIR = path.join(ROOT, 'docs')
const PUBLIC_ASSETS_DIR = path.join(DOCS_DIR, 'public', 'assets')
const CACHE_DIR = path.join(ROOT, '.cache', 'repos')

const args = new Set(process.argv.slice(2))
const FORCE_REMOTE = args.has('--remote') || process.env.SYNC_REMOTE === '1'
const FORCE_LOCAL = args.has('--local')

const PROJECTS = [
  {
    id: 'sandbox',
    repo: 'shell-echo/sandbox',
    branch: 'main',
    localDir: path.resolve(ROOT, '../sandbox'),
    layout: 'suffix',
    assetDirs: ['docs/assets'],
    assetFiles: [],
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
  },
  {
    id: 'veronica',
    repo: 'shell-echo/veronica',
    branch: 'main',
    localDir: path.resolve(ROOT, '../veronica'),
    layout: 'suffix',
    assetDirs: ['docs/assets'],
    assetFiles: [],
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
  },
  {
    id: 'browser-client',
    repo: 'shell-echo/browser-client-monorepo',
    branch: 'main',
    localDir: path.resolve(ROOT, '../browser-client'),
    layout: 'subdir',
    assetDirs: ['docs/images'],
    assetFiles: ['docs/browser-agent-demo.mp4', 'docs/browser-agent-demo-poster.png'],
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
  },
]

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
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

function collectFilesRecursive(dir, baseDir) {
  const results = []
  if (!fs.existsSync(dir)) return results
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursive(full, baseDir))
    } else if (entry.isFile()) {
      results.push({
        full,
        repoRel: path.relative(baseDir, full).split(path.sep).join('/'),
      })
    }
  }
  return results
}

function normalizeSlug(fileBaseName) {
  const lower = fileBaseName.toLowerCase()
  return lower === 'readme' ? 'index' : lower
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

  for (const relDir of project.assetDirs) {
    const srcDir = path.join(repoRoot, relDir)
    for (const f of collectFilesRecursive(srcDir, repoRoot)) {
      const relUnderDocs = f.repoRel.replace(/^docs\//, '')
      const destFull = path.join(destBase, relUnderDocs)
      ensureDir(path.dirname(destFull))
      fs.copyFileSync(f.full, destFull)
      assetMap.set(f.repoRel, `/assets/${project.id}/${relUnderDocs}`)
    }
  }

  for (const relFile of project.assetFiles) {
    const srcFull = path.join(repoRoot, relFile)
    if (!fs.existsSync(srcFull)) continue
    const relUnderDocs = relFile.replace(/^docs\//, '')
    const destFull = path.join(destBase, relUnderDocs)
    ensureDir(path.dirname(destFull))
    fs.copyFileSync(srcFull, destFull)
    assetMap.set(relFile, `/assets/${project.id}/${relUnderDocs}`)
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

  // Fallback to GitHub blob/tree URL so no link is ever broken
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
  // Reference link definitions: [ref]: url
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

  // HTML attributes: href="...", src="...", poster="..."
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

  // Escape raw Vue mustache syntax {{ ... }} in prose so VitePress SFC doesn't crash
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
    // Skip inline code spans untouched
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

    // Match markdown link or image: [label](target) or ![alt](target)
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

function buildIndexBanner(project, lang) {
  const b = project.banner[lang]
  const zh = lang === 'zh'
  const repoUrl = `https://github.com/${project.repo}`
  return [
    '<div class="se-project-banner">',
    `  <p style="margin:0;color:var(--vp-c-text-2);line-height:1.65;">${b.tagline}</p>`,
    '  <div class="se-project-banner-links">',
    `    <a class="se-btn-primary" href="${b.quickstart}">${zh ? '快速开始' : 'Quickstart'}</a>`,
    `    <a class="se-btn-secondary" href="${b.architecture}">${zh ? '架构与设计' : 'Architecture'}</a>`,
    `    <a class="se-btn-secondary" href="${repoUrl}" target="_blank" rel="noreferrer">GitHub ↗</a>`,
    '  </div>',
    '</div>',
    '',
    `<p><img src="${b.preview}" alt="${b.previewAlt}" style="border-radius:12px;border:1px solid var(--vp-c-divider);width:100%;" /></p>`,
    '',
  ].join('\n')
}

function injectBannerAfterH1(markdown, bannerHtml) {
  const lines = markdown.split('\n')
  const h1Index = lines.findIndex((l) => /^#\s+/.test(l))
  if (h1Index === -1) {
    return `${bannerHtml}\n${markdown}`
  }
  lines.splice(h1Index + 1, 0, '', bannerHtml)
  return lines.join('\n')
}

function syncProject(project) {
  const repoRoot = resolveRepoCheckout(project)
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
      rewritten = injectBannerAfterH1(rewritten, buildIndexBanner(project, entry.lang))
    }

    ensureDir(path.dirname(entry.destFull))
    fs.writeFileSync(entry.destFull, rewritten, 'utf8')
  }

  console.log(
    `[sync] ${project.id}: synced ${docEntries.length} docs and ${assetMap.size} assets`,
  )
}

for (const project of PROJECTS) {
  syncProject(project)
}
console.log('[sync] All projects synced successfully.')
