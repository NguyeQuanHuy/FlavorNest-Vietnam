import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/fruehlingsrollen-rezept');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/fruehlingsrollen-rezept',
        languages: { en: '/recipes/nem-ran', de: '/stories/fruehlingsrollen-rezept' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
