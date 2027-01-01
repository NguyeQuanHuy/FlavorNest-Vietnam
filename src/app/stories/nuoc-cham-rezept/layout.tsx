import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/nuoc-cham-rezept');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/nuoc-cham-rezept',
        languages: { en: '/stories/nuoc-cham-guide', de: '/stories/nuoc-cham-rezept' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
