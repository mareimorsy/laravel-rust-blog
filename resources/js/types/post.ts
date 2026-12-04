export interface Post {
    id: number;
    title: string;
    body: string;
    created_at: string;
    updated_at: string;
}

export function formatDate(timestamp: string): string {
    return new Date(timestamp).toLocaleDateString('en-US', { dateStyle: 'long' });
}
