'use client';

// ─────────────────────────────────────────────────────────────────────────────
//  app/travel/CityCard.tsx
//  One city on /travel: photo with the name on it, short text, facts,
//  and a link to the local dish. Photos + credits: ./city-media.ts
// ─────────────────────────────────────────────────────────────────────────────

import { useId, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, BedDouble, CalendarDays, MapPin, Sparkles, UtensilsCrossed } from 'lucide-react';
import { CITY_MEDIA } from './city-media';

const serif = { fontFamily: "'Playfair Display', Georgia, serif" };

export interface TravelCity {
    name: string;
    nameVi: string;
    type: string;
    desc: string;
    highlight: string;
    bestDish: string;
    bestDishSlug: string;
    stay: string;
    bestTime: string;
    avoid?: string;
    foodStreet: string;
}

/** "Hanoi" and "Hà Nội" are the same name: compare without accents and spaces. */
const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').replace(/đ/gi, 'd').toLowerCase();

export default function CityCard({ city, color, index }: { city: TravelCity; color: string; index: number }) {
    const [open, setOpen] = useState(false);
    const descId = useId();
    const media = CITY_MEDIA[city.name];
    const isVietnameseName = city.name === city.nameVi;
    const facts = [
        { Icon: CalendarDays, label: 'Best time', value: city.bestTime },
        { Icon: Sparkles, label: 'Highlights', value: city.highlight },
        { Icon: BedDouble, label: 'Where to stay', value: city.stay },
        { Icon: MapPin, label: 'Food streets', value: city.foodStreet },
    ];

    return (
        <motion.article
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index, 5) * 0.05, duration: 0.3 }}
            className="overflow-hidden rounded-3xl bg-white"
            style={{ border: '1px solid rgba(75,46,26,0.08)', boxShadow: '0 18px 40px -32px rgba(45,26,14,0.45)' }}
        >
            {/* Photo + name */}
            <div className="relative aspect-[4/3] sm:aspect-[2/1]" style={{ background: '#2D1A0E' }}>
                {media && (
                    <Image
                        src={media.photo}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 740px"
                        className="object-cover"
                        style={{ objectPosition: media.position ?? 'center' }}
                    />
                )}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,11,5,0.82) 0%, rgba(20,11,5,0.25) 42%, transparent 65%)' }} />
                <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold" style={{ color }}>{city.type}</span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:px-7 sm:pb-6">
                    <h3
                        className={`font-bold leading-tight text-white ${isVietnameseName ? 'notranslate' : ''}`}
                        translate={isVietnameseName ? 'no' : undefined}
                        style={{ ...serif, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)' }}
                    >
                        {city.name}
                    </h3>
                    {plain(city.name) !== plain(city.nameVi) && (
                        <p className="fn-not-in-vi notranslate mt-0.5 text-[15px] italic" translate="no" lang="vi" style={{ ...serif, color: 'rgba(255,255,255,0.85)' }}>{city.nameVi}</p>
                    )}
                </div>
            </div>

            <div className="p-5 sm:p-7">
                {/* Text: shortened on phones, full from tablet up */}
                <p id={descId} className={`text-[16px] leading-[1.7] ${open ? '' : 'max-sm:line-clamp-3'}`} style={{ color: 'rgba(45,26,14,0.85)' }}>{city.desc}</p>
                <button
                    type="button"
                    onClick={() => setOpen(o => !o)}
                    aria-expanded={open}
                    aria-controls={descId}
                    className="-ml-2 min-h-[44px] px-2 text-[14px] font-semibold sm:hidden"
                    style={{ color: '#B45309' }}
                >
                    {open ? 'Show less' : 'Read more'}
                </button>

                <dl className="mt-3 grid gap-x-8 gap-y-5 sm:mt-6 sm:grid-cols-2">
                    {facts.map(({ Icon, label, value }) => (
                        <div key={label} className="flex gap-3">
                            <Icon size={18} className="mt-0.5 flex-shrink-0" color="#B45309" aria-hidden />
                            <div className="min-w-0">
                                <dt className="text-[13px] font-semibold" style={{ color: 'rgba(75,46,26,0.72)' }}>{label}</dt>
                                <dd className="mt-0.5 text-[15px] leading-relaxed" style={{ color: '#2D1A0E' }}>{value}</dd>
                            </div>
                        </div>
                    ))}
                </dl>

                {city.avoid && (
                    <p className="mt-6 flex items-start gap-2.5 rounded-xl px-4 py-3 text-[14px] leading-snug" style={{ background: '#FEF3C7', color: '#92400E' }}>
                        <AlertTriangle size={16} className="mt-0.5 flex-shrink-0" aria-hidden /> <span><strong>Avoid:</strong> {city.avoid}</span>
                    </p>
                )}

                {media && (
                    <p className="mt-5 text-[12px]" style={{ color: 'rgba(75,46,26,0.65)' }}>
                        Photo:{' '}
                        <a href={media.source} target="_blank" rel="noopener noreferrer" className="notranslate underline underline-offset-2" translate="no">{media.artist}</a>
                        {' · '}
                        {media.licenseUrl
                            ? <a href={media.licenseUrl} target="_blank" rel="noopener noreferrer" className="notranslate underline underline-offset-2" translate="no">{media.license}</a>
                            : <span className="notranslate" translate="no">{media.license}</span>}
                        {' · cropped, via Wikimedia Commons'}
                    </p>
                )}
            </div>

            {/* Local dish */}
            <Link
                href={`/recipes/${city.bestDishSlug}`}
                className="group flex items-center gap-4 border-t px-5 py-4 transition-colors hover:bg-[#FBF8F4] sm:px-7"
                style={{ borderColor: 'rgba(75,46,26,0.08)', color: '#2D1A0E', textDecoration: 'none' }}
            >
                <span className="relative flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl" style={{ background: '#FEF3C7' }}>
                    {media?.dishPhoto
                        ? <Image src={media.dishPhoto} alt="" fill sizes="56px" className="object-cover" />
                        : <UtensilsCrossed size={20} color="#B45309" aria-hidden />}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-[13px]" style={{ color: 'rgba(75,46,26,0.72)' }}>Cook the local dish</span>
                    <span className="block text-[16px] font-semibold leading-snug">{city.bestDish}</span>
                </span>
                <ArrowRight size={18} className="flex-shrink-0 transition-transform group-hover:translate-x-1" color="#B45309" aria-hidden />
            </Link>
        </motion.article>
    );
}
