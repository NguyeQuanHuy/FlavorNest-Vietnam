import { pageMetadata } from '@/lib/page-seo';

const base = pageMetadata('/stories/nuoc-cham-guide');

export const metadata = {
    ...base,
    alternates: {
        ...(base.alternates ?? {}),
        languages: { en: '/stories/nuoc-cham-guide', de: '/stories/nuoc-cham-rezept' },
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
