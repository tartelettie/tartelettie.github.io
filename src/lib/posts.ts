import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 초안(draft: true)을 제외한 글을 최신순으로 반환합니다. */
export async function getPublishedPosts(): Promise<Post[]> {
  const { getCollection } = await import('astro:content');
  const posts = await getCollection('blog', ({ data }) => data.draft !== true);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** '2026.12.11' 형태 */
export function formatDateShort(date: Date): string {
  const parts = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}.${get('month')}.${get('day')}`;
}

/** '2026년 12월 11일' 형태 */
export function formatDateLong(date: Date): string {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function toISODate(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** 한국어 기준 대략적인 읽기 시간(분). 분당 약 500자. */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\-|]/g, ' ');
  const chars = text.replace(/\s/g, '').length;
  return Math.max(1, Math.round(chars / 500));
}

/** 연도별로 묶어 최신 연도부터 반환합니다. */
export function groupByYear(posts: Post[]): Array<[string, Post[]]> {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const year = String(new Date(post.data.pubDate).getFullYear());
    const list = map.get(year) ?? [];
    list.push(post);
    map.set(year, list);
  }
  return [...map.entries()].sort((a, b) => Number(b[0]) - Number(a[0]));
}

export function tagSlug(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, '-');
}

export interface TagInfo {
  name: string;
  slug: string;
  count: number;
}

/** 글에 붙은 태그를 많이 쓰인 순으로 집계합니다. */
export function tagList(posts: Post[]): TagInfo[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      const name = tag.trim();
      if (!name) continue;
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: tagSlug(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ko'));
}
