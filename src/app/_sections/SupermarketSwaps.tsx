'use client'
// ─────────────────────────────────────────────────────────────────────────────
//  app/_sections/SupermarketSwaps.tsx
//  Homepage proof of the brand promise: "Real Vietnamese food, from your supermarket."
//  Swaps mirror the substitute data on /ingredients (keep the two in sync).
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SWAP_PRINTS, type SwapPrint } from './swap-prints'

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
  /** Our own woodblock-style drawing: outlined = missing, coloured = the swap */
  print: SwapPrint
  /** Flat print colour: fills the bowl */
  color: string
}

const SWAPS: Swap[] = [
  {
    missing: 'Thai basil',
    missingVi: 'húng quế',
    use: 'Italian basil',
    note: 'Milder, with less anise. Add a little more at the end.',
    usedIn: 'phở, bún bò',
    askFor: 'Basilikum',
    hack: 'Tear in 2–3 mint leaves for the cool, sweet edge.',
    match: 70,
    print: 'basil',
    color: '#E2A32B',
  },
  {
    missing: 'galangal',
    missingVi: 'riềng',
    use: 'Fresh ginger',
    note: 'Same job in the pot, a different flavour. Still delicious.',
    usedIn: 'chả cá, braises',
    askFor: 'Ingwer',
    hack: 'A squeeze of lime brings back galangal’s sharp, piney bite.',
    match: 60,
    print: 'ginger',
    color: '#C8553A',
  },
  {
    missing: 'garlic chives',
    missingVi: 'hẹ',
    use: 'Chives + a little garlic',
    note: 'Regular chives with a small amount of minced garlic.',
    usedIn: 'bánh canh hẹ, gỏi cuốn',
    askFor: 'Schnittlauch + Knoblauch',
    hack: 'In spring, wild garlic (Bärlauch) is even closer.',
    match: 85,
    print: 'chives',
    color: '#DB9479',
  },
  {
    missing: 'rock sugar',
    missingVi: 'đường phèn',
    use: 'White sugar, 75%',
    note: 'Rock sugar is less sweet, so use three quarters of the amount.',
    usedIn: 'phở broth, braises',
    askFor: 'Zucker',
    hack: 'Add it in two goes and taste. Sweetness creeps up as the broth reduces.',
    match: 95,
    print: 'sugar',
    color: '#7FA39A',
  },
]

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]
const serif = { fontFamily: "'Playfair Display', Georgia, serif" }

const INK = '#231710'
const BOWL = 'M5 10H57C56 27 47 38 39 40V45H23V40C15 38 6 27 5 10Z'

/** A rice bowl filled as far as the swap matches the original taste */
function TasteBowl({ swap, delay }: { swap: Swap; delay: number }) {
  const clip = `fn-bowl-${swap.print}`
  return (
    <motion.svg
      initial="empty" whileInView="full" viewport={{ once: true }}
      width="62" height="50" viewBox="0 0 62 50" className="flex-shrink-0"
      role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={swap.match}
      aria-label={`${swap.use} tastes about ${swap.match}% like ${swap.missing}`}
    >
      <clipPath id={clip}><path d={BOWL} /></clipPath>
      <path d={BOWL} fill="#FFFDF6" />
      <g clipPath={`url(#${clip})`}>
        <motion.g
          variants={{ empty: { y: 40 }, full: { y: 0 } }}
          transition={{ duration: 0.9, delay, ease: EASE }}
        >
          <rect x="0" y={12 + (1 - swap.match / 100) * 26} width="62" height="40" fill={swap.color} />
        </motion.g>
      </g>
      <path d={BOWL} fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M23 40H39" stroke={INK} strokeWidth="2" />
    </motion.svg>
  )
}

export default function SupermarketSwaps() {
  return (
    <section
      aria-labelledby="swaps-heading"
      className="px-5 py-20 sm:px-6 lg:py-24"
      style={{ background: '#FAF7F2', fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* the Vietnamese name is redundant when the page itself is shown in Vietnamese */}
      <style>{`html[lang="vi"] .fn-not-in-vi { display: none }`}</style>
      {/* gives the printed lines their hand-cut edge */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="fn-woodcut" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="4.5" />
        </filter>
      </svg>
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
            <h2 id="swaps-heading" className="font-bold leading-[1.05]" style={{ ...serif, fontSize: 'clamp(2rem, 4.4vw, 3.2rem)', color: '#2D1A0E' }}>
              Can&apos;t find it? Swap it.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed" style={{ color: 'rgba(75,46,26,0.8)' }}>
              No Asian grocery nearby? The outlined ingredient is the one you can&apos;t get. The coloured one is at your supermarket, under the German name on the yellow tag.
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
              className="flex w-[80%] flex-shrink-0 snap-start flex-col overflow-hidden rounded-[3px] sm:w-auto"
              style={{ background: '#FFFDF6', border: `3px solid ${INK}`, color: INK }}
            >
              <svg
                viewBox="0 0 300 260" className="block w-full" role="img"
                style={{ borderBottom: `3px solid ${INK}` }}
                aria-label={`Print of ${s.missing} in outline next to ${s.use} in colour`}
                dangerouslySetInnerHTML={{ __html: SWAP_PRINTS[s.print] }}
              />

              <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
                <p className="text-[15px]" style={{ color: 'rgba(75,46,26,0.85)' }}>
                  No {s.missing}<span className="fn-not-in-vi notranslate italic" translate="no" lang="vi"> ({s.missingVi})</span>? Use
                </p>
                <h3 className="mt-1 text-[24px] font-bold leading-[1.15]" style={{ ...serif, color: '#2D1A0E' }}>
                  {s.use}
                </h3>

                {/* German shelf tag */}
                <p
                  lang="de" translate="no"
                  className="notranslate relative mt-3 w-fit py-1.5 pl-6 pr-3 text-[15px] font-bold leading-snug"
                  style={{ background: '#FFD93B', color: '#111', clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%)' }}
                >
                  <span aria-hidden className="absolute left-[10px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full" style={{ background: '#FFFDF6', boxShadow: '0 0 0 1px #111' }} />
                  {s.askFor}
                </p>

                <p className="mt-4 text-[15px] leading-[1.55]" style={{ color: '#4B2E1A' }}>{s.note}</p>
                <p className="mb-5 mt-2.5 text-[15px] leading-[1.55]" style={{ color: '#4B2E1A' }}>
                  <strong>Better still:</strong> {s.hack}
                </p>

                <div className="mt-auto flex items-center gap-3 pt-3.5" style={{ borderTop: `1.5px solid ${INK}` }}>
                  <TasteBowl swap={s} delay={0.25 + i * 0.08} />
                  <p className="text-[15px] leading-snug">
                    <strong>{s.match}%</strong> of the taste
                    <span className="block text-[14px]" style={{ color: 'rgba(75,46,26,0.85)' }}>for {s.usedIn}</span>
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
