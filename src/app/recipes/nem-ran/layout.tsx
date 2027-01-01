import { recipeMetadata } from '../_lib/recipe-seo';

const base = recipeMetadata('nem-ran');

export const metadata = {
    ...base,
    alternates: {
        ...(base.alternates ?? {}),
        languages: { en: '/recipes/nem-ran', de: '/stories/fruehlingsrollen-rezept' },
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
