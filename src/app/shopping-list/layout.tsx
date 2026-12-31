import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Your Shopping List',
    description: 'Ingredients from the recipes you added, sorted by shop, with German names.',
    alternates: { canonical: '/shopping-list' },
    robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
