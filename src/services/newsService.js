import { newsGet } from './apiClient';
export async function fetchNews(options) {
    const feed = await newsGet(options);
    return {
        source: feed.source,
        items: feed.items.filter((item) => item.title && item.url && item.publishedAt),
    };
}
