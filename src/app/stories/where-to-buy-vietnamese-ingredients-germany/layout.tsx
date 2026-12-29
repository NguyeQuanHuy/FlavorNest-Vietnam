import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/where-to-buy-vietnamese-ingredients-germany');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/where-to-buy-vietnamese-ingredients-germany',
        languages: { en: '/stories/where-to-buy-vietnamese-ingredients-germany', de: '/stories/vietnamesische-zutaten-kaufen' },
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
