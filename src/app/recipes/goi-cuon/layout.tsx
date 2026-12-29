import type { Metadata } from 'next';
import { recipeMetadata } from '../_lib/recipe-seo';

// Same dish as /recipes/fresh-spring-rolls (the pillar page): send ranking signals there.
export const metadata: Metadata = {
    ...recipeMetadata('goi-cuon'),
    alternates: { canonical: '/recipes/fresh-spring-rolls' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
