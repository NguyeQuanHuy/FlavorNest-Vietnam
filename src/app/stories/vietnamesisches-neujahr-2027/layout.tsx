import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/vietnamesisches-neujahr-2027');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/vietnamesisches-neujahr-2027',
        languages: { en: '/stories/tet-2027', de: '/stories/vietnamesisches-neujahr-2027' },
    },
    openGraph: { ...base.openGraph, locale: 'de_DE' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
