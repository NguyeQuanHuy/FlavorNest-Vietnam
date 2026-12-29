import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/sommerrollen-rezept');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/sommerrollen-rezept',
        languages: { en: '/recipes/fresh-spring-rolls', de: '/stories/sommerrollen-rezept' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
