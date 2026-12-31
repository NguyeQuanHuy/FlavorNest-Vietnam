// Small in-memory rate limiter (per server instance). Slows down password guessing;
// for strict limits across all instances use a shared store (e.g. Upstash Redis).
const hits = new Map<string, number[]>()

/** true if `key` has made fewer than `max` attempts in the last `windowMs` (and records this one) */
export function allow(key: string, max = 10, windowMs = 15 * 60_000): boolean {
    const now = Date.now()
    const recent = (hits.get(key) ?? []).filter(t => now - t < windowMs)
    if (recent.length >= max) { hits.set(key, recent); return false }
    recent.push(now)
    hits.set(key, recent)
    if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < windowMs)) hits.delete(k)
    return true
}
