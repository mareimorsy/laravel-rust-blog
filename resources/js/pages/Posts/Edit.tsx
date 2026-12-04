import { Form, Link } from '@inertiajs/react';

import PostFields from '../../components/PostFields';
import BlogLayout from '../../layouts/BlogLayout';
import type { Post } from '../../types/post';

export default function Edit({ post }: { post: Post }) {
    return (
        <BlogLayout>
            <h1 className="mb-8 font-serif text-4xl">Edit post</h1>

            <Form action={`/posts/${post.id}`} method="put" className="flex flex-col gap-8">
                {({ errors, processing }) => (
                    <>
                        <PostFields post={post} errors={errors} />

                        <div className="flex items-center gap-4">
                            <button
                                type="submit"
                                disabled={processing}
                                className="cursor-pointer rounded-full bg-[#1b1b18] px-6 py-2.5 font-medium text-white transition hover:bg-black disabled:opacity-50"
                            >
                                {processing ? 'Saving…' : 'Save changes'}
                            </button>
                            <Link href={`/posts/${post.id}`} className="text-sm text-[#706f6c] hover:text-[#1b1b18]">
                                Cancel
                            </Link>
                        </div>
                    </>
                )}
            </Form>
        </BlogLayout>
    );
}
