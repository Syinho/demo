import { cpSync, existsSync, mkdirSync, readdirSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = dirname(fileURLToPath(import.meta.url))
const outDir = resolve(root, 'dist')

// 虚拟入口：构建只是为了拿 Vite 的生命周期，产物全靠下面的静态拷贝
const ENTRY_ID = 'virtual:demo-entry'

// demos 下每个带 index.html 的目录都算一个 demo
function listDemos() {
  const dir = resolve(root, 'demos')
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(resolve(dir, entry.name, 'index.html')))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'zh-Hans-CN'))
}

// base 为空串时用相对链接，方便打包结果放在任意路径下
function renderIndex(names, base) {
  const items = names
    .map((name) => {
      const href = base + 'demos/' + encodeURIComponent(name) + '/'
      return `<li><a href="${href}">${name}</a></li>`
    })
    .join('\n      ')

  return `<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>demo</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 48px 24px 64px;
        font: 14px/1.7 -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
        color: #1f2328;
        background: #f6f7f9;
      }
      main { max-width: 760px; margin: 0 auto; }
      h1 { margin: 0 0 4px; font-size: 20px; letter-spacing: 0.02em; }
      p.meta { margin: 0 0 24px; color: #6b7280; font-size: 13px; }
      ul {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
        gap: 8px;
      }
      a {
        display: block;
        padding: 10px 14px;
        border: 1px solid #e5e7eb;
        border-radius: 10px;
        background: #fff;
        color: inherit;
        text-decoration: none;
        transition: border-color 0.15s, transform 0.1s;
      }
      a:hover { border-color: #111827; }
      a:active { transform: scale(0.99); }
      code { padding: 1px 5px; border-radius: 4px; background: #eceef1; font-size: 12px; }
    </style>
  </head>
  <body>
    <main>
      <h1>demo</h1>
      <p class="meta">${names.length} 个 demo</p>
      <ul>
      ${items}
      </ul>
    </main>
  </body>
</html>`
}

// 开发时的目录页，线上没有这个文件
function devIndex() {
  return {
    name: 'demo-dev-index',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0]
        const isHome = url === '/' || url === '/index.html'
        if (!isHome) {
          next()
          return
        }
        const html = renderIndex(listDemos(), '/')
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.setHeader('Cache-Control', 'no-cache')
        res.end(html)
      })
    }
  }
}

// demo 都是普通 script，Vite 接管不了，改完直接整页刷新
function liveReload() {
  return {
    name: 'demo-live-reload',
    apply: 'serve',
    configureServer(server) {
      const shouldReload = (file) => {
        const normalized = file.replace(/\\/g, '/')
        if (normalized.includes('/node_modules/')) {
          return false
        }
        return /\.(css|js)$/.test(normalized)
      }
      const reload = (file) => {
        if (shouldReload(file)) {
          server.ws.send({ type: 'full-reload', path: '*' })
        }
      }
      server.watcher.on('change', reload)
      server.watcher.on('add', reload)
      server.watcher.on('unlink', reload)
    }
  }
}

// 删目录时绕开 rm -rf，逐个文件删
function purge(dir) {
  if (!existsSync(dir)) {
    return
  }
  readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    const full = resolve(dir, entry.name)
    if (entry.isDirectory()) {
      purge(full)
    } else {
      unlinkSync(full)
    }
  })
  rmdirSync(dir)
}

function virtualEntry() {
  return {
    name: 'demo-virtual-entry',
    resolveId(id) {
      if (id === ENTRY_ID) {
        return '\0' + ENTRY_ID
      }
      return null
    },
    load(id) {
      if (id === '\0' + ENTRY_ID) {
        return 'export default {}'
      }
      return null
    }
  }
}

// 打包：demos/ 与 public/ 原样拷贝，路径一个字都不改
function staticCopy() {
  return {
    name: 'demo-static-copy',
    apply: 'build',
    closeBundle() {
      const names = listDemos()
      purge(outDir)
      mkdirSync(outDir, { recursive: true })
      cpSync(resolve(root, 'demos'), resolve(outDir, 'demos'), { recursive: true })
      cpSync(resolve(root, 'public'), resolve(outDir, 'public'), { recursive: true })
      writeFileSync(resolve(outDir, 'index.html'), renderIndex(names, ''))
      console.log('\n静态拷贝完成 -> dist/（' + names.length + ' 个 demo）')
    }
  }
}

export default defineConfig({
  root,
  appType: 'mpa',
  // public/ 要按普通目录访问，不能交给 Vite 当静态根
  publicDir: false,
  server: {
    port: 5173,
    host:'0.0.0.0'
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    // 关闭 rollup 写盘，产物由 staticCopy 负责
    write: false,
    rollupOptions: {
      input: ENTRY_ID
    }
  },
  plugins: [virtualEntry(), devIndex(), liveReload(), staticCopy()]
})
