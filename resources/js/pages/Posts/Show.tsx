import { Link } from '@inertiajs/react';

import BlogLayout from '../../layouts/BlogLayout';
import { formatDate, type Post } from '../../types/post';

export default function Show({ post }: { post: Post }) {
    return (
        <BlogLayout>
            <article className="flex flex-col gap-8">
                <header className="flex flex-col gap-3">
                    <Link href="/posts" className="text-sm text-[#706f6c] hover:text-[#1b1b18]">
                        ← All posts
                    </Link>
                    <h1 className="font-serif text-5xl leading-tight tracking-tight">{post.title}</h1>
                    <time dateTime={post.created_at} className="text-sm text-[#706f6c]">
                        {formatDate(post.created_at)}
                    </time>
                </header>

                <div className="text-lg leading-relaxed whitespace-pre-line text-[#2e2d29]">{post.body}</div>

                <footer className="flex items-center gap-4 border-t border-[#1b1b18]/10 pt-6 text-sm">
                    <Link href={`/posts/${post.id}/edit`} className="font-medium hover:text-[#c22600]">
                        Edit
                    </Link>
                    <Link
                        href={`/posts/${post.id}`}
                        method="delete"
                        as="button"
                        onBefore={() => confirm('Delete this post?')}
                        className="cursor-pointer text-[#706f6c] hover:text-[#c22600]"
                    >
                        Delete
                    </Link>
                </footer>
            </article>
        </BlogLayout>
    );
}
