import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/pho-rezept');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/pho-rezept',
        languages: { en: '/recipes/pho-bo', de: '/stories/pho-rezept' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
