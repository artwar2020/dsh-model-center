/** @fileoverview dsh-model-center 宿主端：合并免费模型清单（OpenRouter :free + AA 指数）、TeamoRouter 价格/余额、国内价格表，向客户端提供只读路由；并寄养挂载用量计量后端（dsh-usage-stats）。 */
import { homedir } from 'node:os'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { request as httpsRequest } from 'node:https'
import { pathToFileURL } from 'node:url'

export const name = 'model-center'
export const inject = ['webServer']

/** 读取 ~/.dsh/.credentials.yaml 中指定名称的 key（失败返回 null）。 */
function readKey(name) {
  const file = join(homedir(), '.dsh', '.credentials.yaml')
  if (!existsSync(file)) return null
  try {
    const re = new RegExp(`^\\s*${name}\\s*:\\s*(.+)$`)
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const match = re.exec(line.trim())
      if (match !== null) return match[1].trim().replace(/^["']|["']$/g, '')
    }
  } catch { /* fallthrough */ }
  return null
}

/** 读取 TEAMOROUTER_API_KEY。 */
function readApiKey() {
  return readKey('TEAMOROUTER_API_KEY')
}

/** 拉取一次接口响应，解析为 JSON 对象（非 200 抛错）。key 非空时附加 Bearer 认证。 */
function fetchJson(url, timeoutMs = 30000, key = null) {
  return new Promise((resolve, reject) => {
    const headers = {
      accept: 'application/json',
      'user-agent': 'dsh-model-center/0.1',
    }
    if (key) headers.authorization = `Bearer ${key}`
    const req = httpsRequest(url, {
      method: 'GET',
      timeout: timeoutMs,
      headers,
    }, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode}: ${data.slice(0, 120)}`))
          return
        }
        try {
          resolve(JSON.parse(data))
        } catch (e) {
          reject(new Error(`bad JSON: ${e.message}`))
        }
      })
    })
    req.on('error', reject)
    req.on('timeout', () => { req.destroy(new Error('timeout')) })
    req.end()
  })
}

/** 拉取一次纯文本响应（AA 智能指数页）。 */
function fetchText(url, timeoutMs = 45000) {
  return new Promise((resolve, reject) => {
    const req = httpsRequest(url, { method: 'GET', timeout: timeoutMs, headers: { accept: 'text/html', 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      let data = ''
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => {
        if (res.statusCode !== 200) { reject(new Error(`HTTP ${res.statusCode}`)); return }
        resolve(data)
      })
    })
    req.on('error', reject)
    req.on('timeout', () => { req.destroy(new Error('timeout')) })
    req.end()
  })
}

/** 通用缓存：记忆化 fetch + 定时刷新。 */
class JsonCache {
  constructor(fetcher) {
    this.value = null
    this.updatedAt = null
    this.lastError = null
    this.refreshing = null
    this.timer = null
    this.fetcher = fetcher
  }

  start(refreshMs = 6 * 60 * 60 * 1000, immediate = false) {
    if (this.timer !== null) return
    if (immediate) void this.refresh()
    this.timer = setInterval(() => { void this.refresh() }, refreshMs)
    if (typeof this.timer.unref === 'function') this.timer.unref()
  }

  stop() {
    if (this.timer !== null) { clearInterval(this.timer); this.timer = null }
  }

  async refresh() {
    if (this.refreshing !== null) return this.refreshing
    this.refreshing = (async () => {
      try {
        this.value = await this.fetcher()
        this.updatedAt = new Date().toISOString()
        this.lastError = null
      } catch (e) {
        this.lastError = String(e?.message ?? e)
      } finally {
        this.refreshing = null
      }
    })()
    return this.refreshing
  }

  snapshot() {
    return { value: this.value, updatedAt: this.updatedAt, lastError: this.lastError }
  }
}

/** loopback 检查（防外部访问，镜像 pairing 路由围栏）。 */
function isLoopbackRequest(req) {
  const address = req?.socket?.remoteAddress ?? ''
  if (address !== '127.0.0.1' && address !== '::1' && address !== '::ffff:127.0.0.1') return false
  const host = req?.headers?.host
  if (typeof host !== 'string') return false
  let hostUrl
  try { hostUrl = new URL(`http://${host}`) } catch { return false }
  if (hostUrl.hostname !== '127.0.0.1' && hostUrl.hostname !== 'localhost' && hostUrl.hostname !== '[::1]') return false
  const origin = req?.headers?.origin
  if (origin === undefined) return true
  try { return new URL(String(origin)).host === hostUrl.host } catch { return false }
}

/** 从模型 id / 名称提取参数量（单位 B，十亿）。返回 null 表示未知。 */
function extractParamsB(id, name) {
  const patterns = [
    /-(\d+(?:\.\d+)?)b(?:-a\d+[a-z]*)?(?:[-_:/]|$)/i,
    /-(\d+(?:\.\d+)?)b(?:-it)?$/i,
    /[\s(](\d+(?:\.\d+)?)b[\s)]/i,
  ]
  for (const re of patterns) {
    const hit = re.exec(id) ?? re.exec(name ?? '')
    if (hit) { const v = Number(hit[1]); if (Number.isFinite(v) && v > 0) return v }
  }
  return null
}

/** 从 benchmarks 里聚合「文本竞技场」Elo 均分（忽略图像/音频等非文本类目）。 */
function aggregateElo(benchmarks) {
  if (benchmarks == null || typeof benchmarks !== 'object') return null
  const TEXT_CATEGORIES = new Set([
    'text', 'webdev', 'coding', 'codecategories', 'math', 'writing', 'analysis',
    'creative', 'reasoning', 'qa', 'instruction', 'multilingual', 'chat',
  ])
  const elos = []
  for (const [arena, entries] of Object.entries(benchmarks)) {
    if (!Array.isArray(entries)) continue
    for (const e of entries) {
      if (e == null || typeof e.elo !== 'number') continue
      const category = String(e.category ?? '').toLowerCase()
      if (TEXT_CATEGORIES.has(category) || category === '') elos.push(e.elo)
    }
  }
  if (elos.length === 0) return null
  return Math.round(elos.reduce((s, v) => s + v, 0) / elos.length)
}

/** 规范化模型名用于匹配：小写、去括号备注、去分隔符。 */
function normalizeName(label) {
  return String(label)
    .toLowerCase()
    .replace(/\((?:max|with fallback|thinking|min|preview|exp|free)[^)]*\)/g, '')
    .replace(/[^a-z0-9]+/g, '')
}

/** 拉取 Artificial Analysis 智能指数（能力综合评分）。返回 Map<规范化模型名, {score}>。 */
async function fetchIntelligenceIndex() {
  const html = await fetchText('https://artificialanalysis.ai/models')
  const map = new Map()
  const loose = /"label":"([^"]+)","intelligenceIndex":([0-9.]+)/g
  let m
  while ((m = loose.exec(html)) !== null) {
    const score = Number(m[2])
    if (Number.isFinite(score)) map.set(normalizeName(m[1]), { score })
  }
  const escaped = /\\"name\\":\\"([^"\\]{2,80})\\"(?:(?!\\"name\\":).){0,800}?\\"intelligenceIndex\\":([0-9.]+)/g
  while ((m = escaped.exec(html)) !== null) {
    const score = Number(m[2])
    if (!Number.isFinite(score)) continue
    const key = normalizeName(m[1])
    if (!map.has(key)) map.set(key, { score })
  }
  return map
}

/** 能力星级（1-5）：优先用 AA 智能指数，Elo/参数量仅兜底。 */
function strengthTier(paramsB, elo, aaScore) {
  if (aaScore !== null && aaScore !== undefined) {
    const stars = aaScore >= 55 ? 5 : aaScore >= 45 ? 4 : aaScore >= 35 ? 3 : aaScore >= 25 ? 2 : 1
    return { tier: stars, label: `AA ${Math.round(aaScore)}`, source: 'aa' }
  }
  const eloStars = elo !== null
    ? (elo >= 1250 ? 5 : elo >= 1180 ? 4 : elo >= 1100 ? 3 : 2)
    : null
  const paramStars = paramsB !== null
    ? (paramsB >= 200 ? 5 : paramsB >= 80 ? 4 : paramsB >= 25 ? 3 : paramsB >= 10 ? 2 : 1)
    : null
  const stars = Math.max(eloStars ?? 0, paramStars ?? 0)
  return { tier: stars === 0 ? null : stars, label: stars > 0 ? '★'.repeat(stars) : null }
}

/** 统一综合分（0-100）：把不同来源的能力信号归一化到同一把尺子。 */
function unifiedScore(aaScore, elo, paramsB, tierSource) {
  let base = null
  if (aaScore !== null && aaScore !== undefined) {
    base = Math.min(95, Math.max(20, Math.round((aaScore / 65) * 95)))
  } else if (elo !== null && elo !== undefined) {
    base = Math.min(90, Math.max(25, Math.round(((elo - 1050) / 300) * 65 + 25)))
  } else if (paramsB !== null && paramsB !== undefined) {
    base = Math.min(70, Math.max(15, Math.round((Math.log10(paramsB) / Math.log10(600)) * 55 + 15)))
  }
  return base === null ? null : { value: base, inferred: tierSource !== 'aa' }
}

/** 推导模型专长标签。 */
function deriveSpecialty(id, description, inputModalities, benchmarks) {
  const idLc = String(id).toLowerCase()
  const desc = String(description ?? '')
  const descLc = desc.toLowerCase()
  const inputs = Array.isArray(inputModalities) ? inputModalities : []
  if (/-code(:|$|-)/.test(idLc)) return '代码'
  if (/-vl(-|:|$)/.test(idLc)) return '视觉理解'
  if (/content-safety/.test(idLc)) return '内容审核'
  if (/guardrail|moderates? content|content safety/.test(descLc)) return '内容审核'
  if (/coding agent|agentic coding|for coding,|designed for coding/.test(descLc)) return '代码'
  if (/music generation|songs/.test(descLc)) return '音乐生成'
  if (/video understanding|document intelligence/.test(descLc)) return '视频/文档理解'
  if (/long-horizon software|software engineering/.test(descLc)) return '软件工程'
  if (/data extraction|rag, and long-context|RAG/.test(descLc)) return '数据提取'
  if (/high-throughput/.test(descLc)) return '高速推理'
  let bestCat = null, bestElo = 0
  if (benchmarks && typeof benchmarks === 'object') {
    for (const entries of Object.values(benchmarks)) {
      if (!Array.isArray(entries)) continue
      for (const e of entries) {
        if (typeof e.elo === 'number' && e.elo > bestElo) { bestElo = e.elo; bestCat = String(e.category ?? '') }
      }
    }
  }
  if (bestCat && bestElo >= 1200) {
    const DESIGN = new Set(['3d', 'uicomponent', 'website', 'dataviz', 'gamedev', 'svg', 'asciiart'])
    const CODE = new Set(['codecategories', 'webdev', 'fullstack', 'webapps'])
    if (DESIGN.has(bestCat)) return '前端设计'
    if (CODE.has(bestCat)) return '代码'
  }
  const nonText = inputs.filter((x) => x !== 'text')
  if (nonText.includes('video') || nonText.includes('audio')) return '多模态'
  if (nonText.includes('image')) return '视觉理解'
  if (/reasoning model|reasoning and non-/.test(descLc)) return '通用推理'
  return null
}

/** OpenRouter :free 模型清单 → 精简结构。 */
async function fetchOpenRouterFreeModels() {
  const parsed = await fetchJson('https://openrouter.ai/api/v1/models')
  if (!Array.isArray(parsed.data)) throw new Error('上游响应缺少 data 数组')
  let aaIndex = new Map()
  try { aaIndex = await fetchIntelligenceIndex() } catch { /* AA 不可达时跳过 */ }
  const free = []
  for (const m of parsed.data) {
    const p = m.pricing ?? {}
    const isZeroPrompt = Number(p.prompt) === 0
    const isZeroCompletion = Number(p.completion) === 0
    if (!isZeroPrompt || !isZeroCompletion) continue
    if (m.id === 'openrouter/free') continue
    const modality = String(m.architecture?.modality ?? 'text')
    if (!modality.includes('text')) continue
    const paramsB = extractParamsB(m.id, m.name)
    const elo = aggregateElo(m.benchmarks)
    const bareName = String(m.name ?? '').replace(/^.*?:\s*/, '')
    let aaScore = null
    for (const candidate of [bareName, m.vendor + ' ' + bareName, m.id.split('/').pop().replace(/:free$/, '').replace(/-/g, ' ')]) {
      const hit = aaIndex.get(normalizeName(candidate))
      if (hit !== undefined) { aaScore = hit.score; break }
    }
    if (aaScore === null) {
      const n = normalizeName(bareName)
      if (n.length >= 6) {
        for (const [k, v] of aaIndex) {
          if (k.startsWith(n) || n.startsWith(k)) { aaScore = v.score; break }
        }
      }
    }
    const { tier, label, source } = strengthTier(paramsB, elo, aaScore)
    const supported = Array.isArray(m.supported_parameters) ? m.supported_parameters : []
    const score = unifiedScore(aaScore, elo, paramsB, source)
    const specialty = deriveSpecialty(m.id, m.description, m.architecture?.input_modalities, m.benchmarks)
    free.push({
      id: m.id,
      name: m.name ?? m.id,
      vendor: m.id.split('/')[0] ?? '',
      contextLength: Number(m.context_length ?? 0),
      paramsB,
      elo,
      specialty,
      aaScore: aaScore !== null ? Math.round(aaScore * 10) / 10 : null,
      score: score ? score.value : null,
      scoreInferred: score ? score.inferred : true,
      tier,
      tierLabel: label,
      tierSource: source,
      supportsTools: supported.includes('tools'),
      supportsReasoning: supported.includes('reasoning') || supported.includes('include_reasoning'),
      description: String(m.description ?? '').slice(0, 200),
      createdAt: m.created ?? null,
      modality,
    })
  }
  free.sort((a, b) => ((b.score ?? -1) - (a.score ?? -1)) || (b.tier - a.tier) || (b.contextLength - a.contextLength))
  return free
}

/** TeamoRouter 价格列表。 */
function fetchTeamoPricing(key) {
  return fetchJson('https://api.teamorouter.cn/v1/models/pricing', 20000, key).then((parsed) => {
    if (!Array.isArray(parsed.models)) throw new Error('上游响应缺少 models 数组')
    return parsed.models
  })
}

/** OpenRouter 全量目录的上下文映射（含付费模型；teamo 价格接口不带 context 字段）。 */
async function fetchContextCatalog() {
  const parsed = await fetchJson('https://openrouter.ai/api/v1/models')
  if (!Array.isArray(parsed.data)) throw new Error('上游响应缺少 data 数组')
  const out = []
  for (const m of parsed.data) {
    const cl = Number(m.context_length ?? 0)
    if (!cl || !Number.isFinite(cl) || cl <= 0) continue
    out.push({ id: String(m.id ?? ''), name: String(m.name ?? ''), contextLength: cl })
  }
  return out
}

/** 为模型匹配上下文长度：精确 id → 目录尾段 id → 规范化名称。 */
function matchContextLength(catalog, id, displayName) {
  if (!Array.isArray(catalog)) return null
  const lower = String(id ?? '').toLowerCase()
  if (lower === '') return null
  for (const entry of catalog) {
    if (String(entry.id).toLowerCase() === lower) return entry.contextLength
  }
  for (const entry of catalog) {
    const tail = String(entry.id).split('/').pop() ?? ''
    if (tail.toLowerCase() === lower) return entry.contextLength
  }
  const bareName = String(displayName ?? '').trim()
  const target = normalizeName(bareName !== '' ? bareName : lower)
  if (target.length < 4) return null
  for (const entry of catalog) {
    const orBare = String(entry.name).replace(/^.*?:\s*/, '')
    if (normalizeName(orBare) === target) return entry.contextLength
    const orTail = String(entry.id).split('/').pop() ?? ''
    if (orTail !== '' && normalizeName(orTail) === target) return entry.contextLength
  }
  return null
}

/** 国内价格表（~/.dsh/model-prices.json）。 */
function readDomesticPrices() {
  const file = join(homedir(), '.dsh', 'model-prices.json')
  if (!existsSync(file)) return {}
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'))
    const out = {}
    for (const [k, v] of Object.entries(parsed)) {
      if (k.startsWith('_')) continue
      if (v && typeof v === 'object') out[k] = { currency: v.currency ?? 'CNY', input: v.input, output: v.output }
    }
    return out
  } catch {
    return {}
  }
}

/** 真免费实测：向 OpenRouter 发极小请求（max_tokens=1）探测 :free 模型是否真实可用。返回 {ok,ms,status,error}。 */
function probeFreeModel(modelId, key, timeoutMs = 15000) {
  return new Promise((resolve) => {
    const started = Date.now()
    const body = JSON.stringify({
      model: modelId,
      messages: [{ role: 'user', content: 'hi' }],
      max_tokens: 1,
      stream: false,
    })
    const req = httpsRequest({
      hostname: 'openrouter.ai',
      path: '/api/v1/chat/completions',
      method: 'POST',
      timeout: timeoutMs,
      headers: {
        'content-type': 'application/json',
        accept: 'application/json',
        authorization: `Bearer ${key}`,
        'user-agent': 'dsh-model-center/0.1',
      },
    }, (res) => {
      let data = ''
      res.on('data', (c) => { data += c })
      res.on('end', () => {
        const ms = Date.now() - started
        if (res.statusCode === 200) {
          resolve({ ok: true, ms })
        } else {
          resolve({ ok: false, ms, status: res.statusCode, error: data.slice(0, 160) })
        }
      })
    })
    req.on('error', (e) => resolve({ ok: false, ms: Date.now() - started, error: String(e?.message ?? e) }))
    req.on('timeout', () => { req.destroy(new Error('timeout')) })
    req.write(body)
    req.end()
  })
}

export async function apply(ctx) {
  const key = readApiKey()

  const modelsCache = new JsonCache(fetchOpenRouterFreeModels)
  modelsCache.start(6 * 60 * 60 * 1000, true)
  const priceCache = new JsonCache(() => fetchTeamoPricing(key))
  const balanceCache = new JsonCache(() => fetchJson('https://api.teamorouter.cn/v1/billing/balance', 20000, key))
  const ctxCatalogCache = new JsonCache(fetchContextCatalog)
  ctxCatalogCache.start(24 * 60 * 60 * 1000, true)
  if (key) {
    priceCache.start(5 * 60 * 1000, true)
    balanceCache.start(2 * 60 * 1000, true)
  }

  /** 通用只读 JSON 路由构造。 */
  function makeRoute(path, cache, forceParam) {
    return {
      kind: 'exact',
      path,
      handler: async (req, res) => {
        if (!isLoopbackRequest(req)) { res.writeHead(403, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'forbidden' })); return }
        if (req.method !== 'GET') { res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'method not allowed' })); return }
        const force = forceParam && new URL(req.url ?? '/', 'http://localhost').searchParams.get('force') === '1'
        let snap = cache.snapshot()
        if (snap.value === null || force) await cache.refresh()
        snap = cache.snapshot()
        res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' })
        res.end(JSON.stringify({ value: snap.value, updatedAt: snap.updatedAt, lastError: snap.lastError }))
      },
    }
  }

  const disposers = []
  disposers.push(ctx.webServer.register(makeRoute('/api/mc/free', modelsCache, true)))
  // pricing 路由：返回前为每个模型富化 contextLength（teamo 接口不带该字段，从 OpenRouter 目录匹配）。
  disposers.push(ctx.webServer.register({
    kind: 'exact',
    path: '/api/mc/pricing',
    handler: async (req, res) => {
      if (!isLoopbackRequest(req)) { res.writeHead(403, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'forbidden' })); return }
      if (req.method !== 'GET') { res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'method not allowed' })); return }
      let snap = priceCache.snapshot()
      if (snap.value === null) await priceCache.refresh()
      snap = priceCache.snapshot()
      let catSnap = ctxCatalogCache.snapshot()
      if (!Array.isArray(catSnap.value)) {
        // 目录未就绪（如启动后首次访问）：等待本次拉取完成，避免整页无 ctx。
        try { await ctxCatalogCache.refresh() } catch { /* 拉取失败时按无目录处理 */ }
        catSnap = ctxCatalogCache.snapshot()
      }
      const catalog = catSnap.value
      const value = Array.isArray(snap.value)
        ? snap.value.map((m) => ({ ...m, contextLength: matchContextLength(catalog, m?.id, m?.display_name) }))
        : snap.value
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' })
      res.end(JSON.stringify({ value, updatedAt: snap.updatedAt, lastError: snap.lastError }))
    },
  }))
  disposers.push(ctx.webServer.register(makeRoute('/api/mc/balance', balanceCache, false)))
  disposers.push(ctx.webServer.register({
    kind: 'exact',
    path: '/api/mc/prices',
    handler: (req, res) => {
      if (!isLoopbackRequest(req)) { res.writeHead(403, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'forbidden' })); return }
      if (req.method !== 'GET') { res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'method not allowed' })); return }
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' })
      res.end(JSON.stringify({ value: readDomesticPrices(), updatedAt: new Date().toISOString(), lastError: null }))
    },
  }))

  const orKey = readKey('OPENROUTER_API_KEY')
  const probeCache = new Map() // modelId -> { at, result }
  disposers.push(ctx.webServer.register({
    kind: 'exact',
    path: '/api/mc/probe',
    handler: async (req, res) => {
      if (!isLoopbackRequest(req)) { res.writeHead(403, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'forbidden' })); return }
      if (req.method !== 'GET') { res.writeHead(405, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ error: 'method not allowed' })); return }
      const model = new URL(req.url ?? '/', 'http://localhost').searchParams.get('model') ?? ''
      if (!model) { res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ ok: false, error: 'missing model' })); return }
      // 只实测 :free 模型（避免对付费模型发请求产生费用）。
      if (!model.endsWith(':free')) { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ ok: false, skipped: true, reason: 'not a free model' })); return }
      if (!orKey) { res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ ok: false, skipped: true, reason: 'no OPENROUTER_API_KEY' })); return }
      const cached = probeCache.get(model)
      if (cached && Date.now() - cached.at < 5 * 60 * 1000) {
        res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' })
        res.end(JSON.stringify({ ...cached.result, cached: true }))
        return
      }
      const result = await probeFreeModel(model, orKey)
      probeCache.set(model, { at: Date.now(), result })
      // 防缓存无限增长：超过 300 条时清掉最老的。
      if (probeCache.size > 300) {
        const first = probeCache.keys().next().value
        if (first !== undefined) probeCache.delete(first)
      }
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' })
      res.end(JSON.stringify(result))
    },
  }))

  ctx.effect(() => () => {
    modelsCache.stop()
    priceCache.stop()
    balanceCache.stop()
    ctxCatalogCache.stop()
    probeCache.clear()
    for (const dispose of disposers) dispose()
  }, 'model-center: cleanup')

  // 用量插件（dsh-usage-stats）UI 退役后，其计量后端由本插件寄养挂载：
  // 继续注册 /api/dsh-usage-stats/* 路由与 meter，沿用同一份持久化状态，用量数据无缝延续。
  try {
    const entry = join(homedir(), '.dsh', 'profiles', 'web', 'node_modules', '@abcdefu_cja', 'dsh-usage-stats', 'lib', 'index.js')
    if (!existsSync(entry)) throw new Error('backend module not found: ' + entry)
    const mod = await import(pathToFileURL(entry).href)
    await mod.apply(ctx)
  } catch (err) {
    console.error('[model-center] 寄养用量后端失败（用量统计标签将不可用）:', err?.message ?? err)
  }
}
