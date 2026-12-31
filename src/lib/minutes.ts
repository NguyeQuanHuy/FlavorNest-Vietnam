/** "35 min", "2 hrs", "1 hr 30 min", "3 days", "45 min + overnight" → minutes (null if no number) */
export function toMinutes(t: string | undefined | null): number | null {
    const s = String(t || '').toLowerCase()
    let m = 0
    for (const [, n, u] of s.matchAll(/(\d+(?:[.,]\d+)?)\s*(days?|d\b|hours?|hrs?|h\b|minutes?|mins?|m\b)/g)) {
        const v = parseFloat(n.replace(',', '.'))
        m += /^d/.test(u) ? v * 1440 : /^h/.test(u) ? v * 60 : v
    }
    if (/overnight/.test(s)) m += 480
    return Math.round(m) || null
}
