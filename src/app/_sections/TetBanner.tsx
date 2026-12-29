'use client'
// ─────────────────────────────────────────────────────────────────────────────
//  app/_sections/TetBanner.tsx
//  Seasonal homepage banner for Tết 2027 → /stories/tet-2027.
//  Hides itself after Rằm tháng Giêng (21 Feb 2027); safe to delete after that.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const TET_UTC = Date.UTC(2027, 1, 5, 17, 0, 0) // midnight 6 Feb 2027 in Vietnam
const HIDE_AFTER_UTC = Date.UTC(2027, 1, 21, 0, 0, 0)

const DISHES = [
  { href: '/recipes/banh-chung', img: '/images/recipes/banh-chung.jpg', vi: 'Bánh Chưng', en: 'Square rice cake' },
  { href: '/recipes/mut-gung', img: '/images/recipes/mut-gung.jpg', vi: 'Mứt Gừng', en: 'Candied ginger' },
  { href: '/recipes/cha-gio', img: '/images/recipes/cha-gio.jpg', vi: 'Chả Giò', en: 'Fried spring rolls' },
]

export default function TetBanner() {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(id)
  }, [])

  if (now !== null && now > HIDE_AFTER_UTC) return null

  const days = now === null ? null : Math.ceil((TET_UTC - now) / 86_400_000)
  const headline =
    days === null ? 'Tết 2027 is Saturday, 6 February'
      : days > 1 ? `Tết is in ${days} days`
        : days === 1 ? 'Tết is tomorrow'
          : 'Chúc mừng năm mới!'

  return (
    <section aria-labelledby="tet-banner-title" className="px-4 py-10 sm:px-6 sm:py-14">
      <motion.div
        initial={{ y: 18 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 overflow-hidden rounded-[28px] p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-12"
        style={{ background: 'linear-gradient(135deg, #2D1A0E 0%, #4B2E1A 55%, #7A2E1A 100%)', boxShadow: '0 30px 70px -35px rgba(45,26,14,0.7)' }}
      >
        {/* soft gold glow, purely decorative */}
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(245,176,65,0.35) 0%, rgba(245,176,65,0) 70%)' }} />

        <div className="relative">
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: '#F5B041', fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', margin: '0 0 12px' }}>
            🧧 Tết 2027 · Year of the Goat
          </p>
          <h2 id="tet-banner-title" style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, lineHeight: 1.08, margin: '0 0 14px' }}>
            {headline}
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.82)', fontSize: 'clamp(1rem, 1.6vw, 1.12rem)', lineHeight: 1.65, margin: '0 0 24px', maxWidth: 520 }}>
            Vietnamese New Year falls on Saturday 6 February. Get the key dates and a three-week plan for cooking the Tết classics with supermarket ingredients.
          </p>
          <div className="flex flex-wrap gap-3">
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/stories/tet-2027" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white" style={{ background: '#D97706', boxShadow: '0 12px 26px -10px rgba(217,119,6,0.8)', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif" }}>
                See the Tết cooking plan <ArrowRight size={17} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/stories/tet-dinner-from-supermarket" className="inline-flex h-12 items-center rounded-full px-6 text-[15px] font-semibold" style={{ color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)', textDecoration: 'none', fontFamily: "'DM Sans', sans-serif" }}>
                Tết dinner for six
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="relative grid grid-cols-3 gap-3">
          {DISHES.map((d, i) => (
            <motion.div
              key={d.href}
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -6 }}
              className={i === 1 ? 'lg:translate-y-6' : ''}
            >
              <Link href={d.href} className="group block overflow-hidden rounded-2xl" style={{ background: 'rgba(255,255,255,0.06)', textDecoration: 'none' }}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image src={d.img} alt={`${d.vi}, ${d.en}`} fill sizes="(max-width: 1024px) 33vw, 180px" className="transition-transform duration-500 group-hover:scale-105" style={{ objectFit: 'cover' }} />
                </div>
                <div className="px-2.5 py-2.5 sm:px-3">
                  <div style={{ fontFamily: "'Playfair Display', serif", color: '#fff', fontSize: 15, fontWeight: 700, lineHeight: 1.2 }}>{d.vi}</div>
                  <div className="hidden sm:block" style={{ fontFamily: "'DM Sans', sans-serif", color: 'rgba(255,255,255,0.65)', fontSize: 12.5 }}>{d.en}</div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
