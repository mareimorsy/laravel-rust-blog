import { Link } from '@inertiajs/react';

import BlogLayout from '../../layouts/BlogLayout';
import { formatDate, type Post } from '../../types/post';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    posts: {
        data: Post[];
        links: PaginationLink[];
        last_page: number;
    };
}

export default function Index({ posts }: Props) {
    return (
        <BlogLayout>
            {posts.data.length === 0 ? (
                <div className="flex flex-col items-center gap-3 py-20 text-center">
                    <p className="font-serif text-3xl">Nothing here yet.</p>
                    <Link href="/posts/create" className="text-[#c22600] underline underline-offset-4">
                        Write the first post
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col divide-y divide-[#1b1b18]/10">
                    {posts.data.map((post) => (
                        <article key={post.id} className="flex flex-col gap-2 py-8 first:pt-0">
                            <time dateTime={post.created_at} className="text-sm text-[#706f6c]">
                                {formatDate(post.created_at)}
                            </time>
                            <h2 className="font-serif text-3xl leading-tight">
                                <Link href={`/posts/${post.id}`} className="hover:text-[#c22600]">
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="line-clamp-3 leading-relaxed text-[#45443f]">{post.body}</p>
                        </article>
                    ))}
                </div>
            )}

            {posts.last_page > 1 && <Pagination links={posts.links} />}
        </BlogLayout>
    );
}

function Pagination({ links }: { links: PaginationLink[] }) {
    return (
        <nav className="mt-10 flex flex-wrap items-center justify-center gap-1 text-sm">
            {links.map((link, index) =>
                link.url ? (
                    <Link
                        key={index}
                        href={link.url}
                        className={`rounded-md px-3 py-1.5 ${link.active ? 'bg-[#1b1b18] text-white' : 'hover:bg-[#1b1b18]/5'}`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={index}
                        className="px-3 py-1.5 text-[#706f6c]/60"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </nav>
    );
}
