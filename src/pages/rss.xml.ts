import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();

  return rss({
    title: 'tartelettie.dev',
    description: '백엔드 개발자 히수의 기술 노트',
    site: context.site ?? 'https://tartelettie.github.io',
    trailingSlash: true,
    customData: '<language>ko</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.pubDate),
      link: `/posts/${post.id}/`,
      categories: post.data.tags ?? [],
    })),
  });
}
