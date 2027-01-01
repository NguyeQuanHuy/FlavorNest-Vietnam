import { recipeMetadata } from '../_lib/recipe-seo';

const base = recipeMetadata('banh-mi');

export const metadata = {
    ...base,
    alternates: {
        ...(base.alternates ?? {}),
        languages: { en: '/recipes/banh-mi', de: '/stories/banh-mi-rezept' },
    },
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
