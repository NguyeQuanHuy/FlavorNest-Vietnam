import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/tet-2027');

export const metadata: Metadata = {
    ...base,
    alternates: {
        canonical: '/stories/tet-2027',
        languages: { en: '/stories/tet-2027', de: '/stories/vietnamesisches-neujahr-2027' },
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
