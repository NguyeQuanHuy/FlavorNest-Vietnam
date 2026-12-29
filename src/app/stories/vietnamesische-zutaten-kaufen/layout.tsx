import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/vietnamesische-zutaten-kaufen');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/vietnamesische-zutaten-kaufen',
        languages: { en: '/stories/where-to-buy-vietnamese-ingredients-germany', de: '/stories/vietnamesische-zutaten-kaufen' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
