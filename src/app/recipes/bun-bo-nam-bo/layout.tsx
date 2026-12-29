import type { Metadata } from 'next';
import { recipeMetadata } from '../_lib/recipe-seo';

const base = recipeMetadata('bun-bo-nam-bo');

export const metadata: Metadata = {
    ...base,
    alternates: { ...base.alternates, languages: { en: '/recipes/bun-bo-nam-bo', de: '/stories/bun-bo-nam-bo-rezept' } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
