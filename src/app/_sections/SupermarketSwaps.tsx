'use client'
// ─────────────────────────────────────────────────────────────────────────────
//  app/_sections/SupermarketSwaps.tsx
//  Homepage proof of the brand promise: "Real Vietnamese food, from your supermarket."
//  Swaps mirror the substitute data on /ingredients (keep the two in sync).
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'

interface Swap {
  missing: string
  missingVi: string
  use: string
  note: string
  usedIn: string
  /** What to look for on the German shelf */
  askFor: string
  /** One extra trick that gets closer to the original */
  hack: string
  /** Editorial estimate of how close the swap tastes, 0–100 */
  match: number
  emoji: string
  /** Card accent: soft background + strong colour */
  tint: string
  accent: string
}

const SWAPS: Swap[] = [
  {
    missing: 'Thai basil',
    missingVi: 'Húng quế',
    use: 'Italian basil',
    note: 'Milder, with less anise — add a little more at the end.',
    usedIn: 'Phở, bún bò',
    askFor: 'Basilikum',
    hack: 'Tear in 2–3 mint leaves for the cool, sweet edge.',
    match: 70,
    emoji: '🌿',
    tint: '#ECF3E4',
    accent: '#4D7C2F',
  },
  {
    missing: 'Galangal',
    missingVi: 'Riềng',
    use: 'Fresh ginger',
    note: 'Same job in the pot, a different flavour — still delicious.',
    usedIn: 'Chả cá, braises',
    askFor: 'Ingwer',
    hack: 'A squeeze of lime brings back galangal’s sharp, piney bite.',
    match: 60,
    emoji: '🫚',
    tint: '#FBF0DC',
    accent: '#B45309',
  },
  {
    missing: 'Garlic chives',
    missingVi: 'Hẹ',
    use: 'Chives + a little garlic',
    note: 'Regular chives with a small amount of minced garlic.',
    usedIn: 'Bánh canh hẹ, gỏi cuốn',
    askFor: 'Schnittlauch + Knoblauch',
    hack: 'In spring, wild garlic (Bärlauch) is even closer.',
    match: 85,
    emoji: '🧄',
    tint: '#EEF4EA',
    accent: '#3F6B3A',
  },
  {
    missing: 'Rock sugar',
    missingVi: 'Đường phèn',
    use: 'White sugar, 75%',
    note: 'Rock sugar is less sweet, so use three quarters of the amount.',
    usedIn: 'Phở broth, braises',
    askFor: 'Zucker',
    hack: 'Add it in two goes and taste — sweetness creeps up as the broth reduces.',
    match: 95,
    emoji: '🍬',
    tint: '#F6EFF6',
    accent: '#8A4B7D',
  },
]

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]
const serif = { fontFamily: "'Playfair Display', Georgia, serif" }

export default function SupermarketSwaps() {
  return (
    <section
      aria-labelledby="swaps-heading"
      className="px-5 py-20 sm:px-6 lg:py-24"
      style={{ background: '#FAF7F2', fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-px w-8" style={{ background: '#D97706' }} />
              <span className="text-[11px] font-bold uppercase" style={{ color: '#D97706', letterSpacing: '0.18em' }}>
                Supermarket swaps
              </span>
            </div>
            <h2 id="swaps-heading" className="font-bold leading-[1.05]" style={{ ...serif, fontSize: 'clamp(2rem, 4.4vw, 3.2rem)', color: '#2D1A0E' }}>
              Can&apos;t find it? <em style={{ color: '#D97706' }}>Swap it.</em>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed" style={{ color: 'rgba(75,46,26,0.62)' }}>
              No Asian grocery nearby? These everyday supermarket swaps keep the dish tasting Vietnamese.
            </p>
          </div>
          <Link
            href="/ingredients"
            className="group hidden items-center gap-1.5 text-[14px] font-semibold transition-colors hover:text-[#B45309] sm:inline-flex"
            style={{ color: '#2D1A0E', textDecoration: 'none' }}
          >
            All ingredient swaps <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Cards: swipe on phones, grid from tablet up */}
        <ul className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {SWAPS.map((s, i) => (
            <motion.li
              key={s.missing}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
              whileHover={{ y: -4 }}
              className="group relative flex w-[80%] flex-shrink-0 snap-start flex-col overflow-hidden rounded-2xl border bg-white sm:w-auto"
              style={{ borderColor: 'rgba(75,46,26,0.08)', boxShadow: '0 1px 2px rgba(45,26,14,0.04), 0 10px 28px -18px rgba(45,26,14,0.35)' }}
            >
              {/* Coloured top: the missing ingredient, crossed out */}
              <div className="relative px-5 pb-4 pt-5 sm:px-6" style={{ background: s.tint }}>
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-3 select-none text-[48px] leading-none opacity-90 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                >
                  {s.emoji}
                </span>
                <p className="text-[11px] font-semibold uppercase" style={{ color: 'rgba(75,46,26,0.5)', letterSpacing: '0.12em' }}>
                  Can&apos;t find
                </p>
                <p className="mt-1 pr-14 text-[17px] font-semibold" style={{ color: 'rgba(45,26,14,0.55)' }}>
                  <span className="line-through decoration-2" style={{ textDecorationColor: `${s.accent}99` }}>{s.missing}</span>
                  <span className="block text-[13px] font-normal italic" style={{ ...serif, color: 'rgba(75,46,26,0.5)' }}>{s.missingVi}</span>
                </p>
                <span
                  aria-hidden
                  className="absolute -bottom-3.5 left-5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white sm:left-6"
                  style={{ background: s.accent, color: '#fff' }}
                >
                  <ArrowDown size={14} strokeWidth={2.6} />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-6 sm:px-6 sm:pb-6">
                {/* Use */}
                <p className="text-[11px] font-semibold uppercase" style={{ color: s.accent, letterSpacing: '0.12em' }}>
                  Use
                </p>
                <p className="mt-1 text-[21px] font-bold leading-snug" style={{ ...serif, color: '#2D1A0E' }}>
                  {s.use}
                </p>
                <p className="mt-2 w-fit rounded-xl px-2.5 py-1 text-[12px] font-semibold leading-snug" style={{ background: s.tint, color: s.accent }}>
                  <span aria-hidden>🛒 </span>Ask for: <span lang="de" className="italic">{s.askFor}</span>
                </p>
                <p className="mt-3 text-[14px] leading-relaxed" style={{ color: 'rgba(75,46,26,0.65)' }}>
                  {s.note}
                </p>

                {/* One extra trick */}
                <p className="mt-3 rounded-xl px-3 py-2.5 text-[13px] leading-snug" style={{ background: '#FFFBF3', color: '#4B2E1A', border: '1px dashed rgba(217,119,6,0.35)' }}>
                  <span aria-hidden>💡 </span><span className="font-semibold">Pro move:</span> {s.hack}
                </p>

                {/* How close it tastes */}
                <div className="mt-auto pt-5">
                  <div className="mb-1.5 flex items-baseline justify-between text-[12px]">
                    <span style={{ color: 'rgba(75,46,26,0.55)' }}>How close it tastes</span>
                    <span className="font-bold" style={{ color: s.accent }}>{s.match}%</span>
                  </div>
                  <div
                    className="h-1.5 w-full overflow-hidden rounded-full"
                    style={{ background: 'rgba(75,46,26,0.08)' }}
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={s.match}
                    aria-label={`${s.use} tastes about ${s.match}% like ${s.missing}`}
                  >
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: s.accent }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.match}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.08, ease: EASE }}
                    />
                  </div>
                  <p className="pt-3 text-[12.5px]" style={{ color: 'rgba(75,46,26,0.5)' }}>
                    Used in: <span style={{ color: '#4B2E1A', fontWeight: 600 }}>{s.usedIn}</span>
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href="/ingredients"
            className="inline-flex items-center gap-2 rounded-full border bg-white px-6 py-3 text-[14px] font-semibold"
            style={{ borderColor: 'rgba(75,46,26,0.18)', color: '#2D1A0E', textDecoration: 'none' }}
          >
            All ingredient swaps <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
