import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

export default function BlogLayout({ children }: { children: ReactNode }) {
    const page = usePage<{ name: string }>();
    const { toast } = page.flash;

    return (
        <div className="min-h-screen bg-[#FDFDFC] text-[#1b1b18]">
            <header className="border-b border-[#1b1b18]/10">
                <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-5">
                    <Link href="/posts" className="font-serif text-2xl tracking-tight">
                        {page.props.name}
                    </Link>
                    <Link
                        href="/posts/create"
                        className="rounded-full bg-[#1b1b18] px-4 py-1.5 text-sm font-medium text-white transition hover:bg-black"
                    >
                        New post
                    </Link>
                </div>
            </header>

            {typeof toast === 'string' && (
                <div role="status" className="bg-[#F53003]/8 text-[#c22600]">
                    <p className="mx-auto max-w-2xl px-6 py-2.5 text-sm font-medium">{toast}</p>
                </div>
            )}

            <main className="mx-auto max-w-2xl px-6 py-12">{children}</main>
        </div>
    );
}
