import type { Metadata } from 'next';
import { recipeMetadata } from '../_lib/recipe-seo';

const base = recipeMetadata('fresh-spring-rolls');

export const metadata: Metadata = {
    ...base,
    alternates: { ...base.alternates, languages: { en: '/recipes/fresh-spring-rolls', de: '/stories/sommerrollen-rezept' } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
