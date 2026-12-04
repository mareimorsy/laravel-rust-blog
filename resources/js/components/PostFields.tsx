import type { Post } from '../types/post';

interface Props {
    post?: Pick<Post, 'title' | 'body'>;
    errors: Partial<Record<string, string>>;
}

const inputClass =
    'w-full rounded-lg border border-[#1b1b18]/15 bg-white px-4 py-3 outline-none transition focus:border-[#1b1b18]/40 focus:ring-4 focus:ring-[#1b1b18]/5';

export default function PostFields({ post, errors }: Props) {
    return (
        <div className="flex flex-col gap-6">
            <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Title</span>
                <input
                    type="text"
                    name="title"
                    defaultValue={post?.title}
                    maxLength={255}
                    autoFocus
                    className={`${inputClass} font-serif text-2xl`}
                />
                {errors.title && <span className="text-sm text-[#c22600]">{errors.title}</span>}
            </label>

            <label className="flex flex-col gap-2">
                <span className="text-sm font-medium">Body</span>
                <textarea name="body" defaultValue={post?.body} rows={14} className={`${inputClass} leading-relaxed`} />
                {errors.body && <span className="text-sm text-[#c22600]">{errors.body}</span>}
            </label>
        </div>
    );
}
