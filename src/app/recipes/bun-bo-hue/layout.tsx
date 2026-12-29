import type { Metadata } from 'next';
import { recipeMetadata } from '../_lib/recipe-seo';

// Same dish as /recipes/hue-spicy-beef-noodle-soup (the pillar page): send ranking signals there.
export const metadata: Metadata = {
    ...recipeMetadata('bun-bo-hue'),
    alternates: { canonical: '/recipes/hue-spicy-beef-noodle-soup' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
