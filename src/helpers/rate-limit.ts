import type { NextRequest } from 'next/server'

interface Entry {
  count: number
  reset: number
}

// best-effort in-memory limiter, each serverless instance keeps its own counts
const createRateLimit = (limit: number, windowMs: number) => {
  const entries = new Map<string, Entry>()

  const limited = (key: string) => {
    const entry = entries.get(key)
    return !!entry && entry.reset > Date.now() && entry.count >= limit
  }

  const hit = (key: string) => {
    const now = Date.now()
    const entry = entries.get(key)
    if (!entry || entry.reset <= now)
      entries.set(key, { count: 1, reset: now + windowMs })
    else entry.count++

    // Drop expired entries so the map can't grow forever
    if (entries.size > 1000)
      entries.forEach((value, k) => {
        if (value.reset <= now) entries.delete(k)
      })
  }

  const reset = (key: string) => {
    entries.delete(key)
  }

  return { hit, limited, reset }
}

const getIp = (request: NextRequest) => {
  const forwarded = request.headers.get('x-forwarded-for')
  return request.ip || forwarded?.split(',')[0].trim() || 'unknown'
}

export { createRateLimit, getIp }
