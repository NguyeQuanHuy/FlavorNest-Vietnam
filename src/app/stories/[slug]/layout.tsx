import { notFound } from 'next/navigation';

// Every real story has its own folder. This catch-all used to show the bún chả
// article for any unknown URL (duplicate content), so unknown slugs now 404.
export default function Layout({ children }: { children: React.ReactNode }) {
    notFound();
    return children;
}
