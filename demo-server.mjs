import {createServer} from 'node:http'
import {readFileSync, existsSync, statSync} from 'node:fs'
import {join, extname, resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {gzipSync} from 'node:zlib'

const distDir = resolve(fileURLToPath(new URL('./dist', import.meta.url)))
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}
const compressible = new Set(['.html', '.js', '.css', '.svg'])
const cache = new Map()

function load(filePath) {
  let entry = cache.get(filePath)
  if (!entry) {
    const raw = readFileSync(filePath)
    const ext = extname(filePath)
    const gz = compressible.has(ext) ? gzipSync(raw) : null
    entry = {raw, gz, type: mime[ext] || 'application/octet-stream', ext}
    cache.set(filePath, entry)
  }
  return entry
}

createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405)
    res.end()
    return
  }
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0])
  let target = resolve(distDir, '.' + urlPath)
  if (target !== distDir && !target.startsWith(distDir + sep)) {
    res.writeHead(403)
    res.end()
    return
  }
  if (existsSync(target) && statSync(target).isDirectory()) {
    target = join(target, 'index.html')
  }
  if (!existsSync(target) || !statSync(target).isFile()) {
    res.writeHead(404)
    res.end()
    return
  }
  const file = load(target)
  const useGzip = file.gz && (req.headers['accept-encoding'] || '').includes('gzip')
  const body = useGzip ? file.gz : file.raw
  const cc = urlPath.startsWith('/_astro/')
    ? 'public, max-age=31536000, immutable'
    : file.ext === '.html'
      ? 'no-cache'
      : 'public, max-age=86400'
  const headers = {
    'Content-Type': file.type,
    'Content-Length': body.length,
    'Cache-Control': cc,
    'X-Robots-Tag': 'noindex, nofollow',
  }
  if (useGzip) {
    headers['Content-Encoding'] = 'gzip'
    headers['Vary'] = 'Accept-Encoding'
  }
  res.writeHead(200, headers)
  if (req.method === 'HEAD') res.end()
  else res.end(body)
}).listen(4357, '127.0.0.1')
