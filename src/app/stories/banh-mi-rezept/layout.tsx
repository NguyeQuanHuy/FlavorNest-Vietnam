import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/banh-mi-rezept');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/banh-mi-rezept',
        languages: { en: '/recipes/banh-mi', de: '/stories/banh-mi-rezept' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
