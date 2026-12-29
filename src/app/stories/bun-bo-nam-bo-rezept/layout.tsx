import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/bun-bo-nam-bo-rezept');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/bun-bo-nam-bo-rezept',
        languages: { en: '/recipes/bun-bo-nam-bo', de: '/stories/bun-bo-nam-bo-rezept' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
