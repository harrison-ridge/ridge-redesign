/** Build-time fetch of latest posts from the Ridge WordPress CMS. */

export interface Post {
  title:   string;
  excerpt: string;
  url:     string;
  date:    string;
  image:   string | null;
}

const API = 'https://cms.ridgemarketing.com/wp-json/wp/v2/posts';

const FALLBACK: Post[] = [
  {
    title:   'How People Search in 2026: Understanding the Split-Path Model',
    excerpt: 'Search has split in two. Here’s how buyers really move between Google and AI assistants — and what it means for your visibility.',
    url:     'https://ridgemarketing.com/blog/how-people-search-in-2026-understanding-the-split-path-model/',
    date:    '2026-05-05',
    image:   'https://cms.ridgemarketing.com/wp-content/uploads/2026/05/Ridge-Eric-Search-AI-Blog-Hero_V2.png',
  },
  {
    title:   'The Pivot Point: Five “Strategic Shift” Moments and How To Handle Them',
    excerpt: 'Every brand hits moments that demand a strategic shift. Here are five of them — and how to navigate each one.',
    url:     'https://ridgemarketing.com/blog/the-pivot-point-5-strategic-shift-moments-any-brand-might-encounter/',
    date:    '2026-03-30',
    image:   'https://cms.ridgemarketing.com/wp-content/uploads/2026/03/Ridge-Pivot-Point-Blog-Hero-v3.jpg',
  },
  {
    title:   'SEO vs. AEO vs. GEO: New Acronyms, Same Mission?',
    excerpt: 'Search optimization is sprouting new acronyms fast. What actually changed — and what still works.',
    url:     'https://ridgemarketing.com/blog/seo-vs-aeo-vs-geo/',
    date:    '2026-01-21',
    image:   'https://cms.ridgemarketing.com/wp-content/uploads/2026/01/Ridge-AEO-GEO-Blog-Hero.webp',
  },
];

const ENTITIES: Record<string, string> = {
  '&#8216;': '‘', '&#8217;': '’', '&#8220;': '“', '&#8221;': '”',
  '&#8211;': '–', '&#8212;': '—', '&#8230;': '…', '&hellip;': '…',
  '&amp;':   '&', '&nbsp;':  ' ', '&#038;':  '&', '&#039;':  "'",
};

function strip(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&[#\w]+;/g, (e) => ENTITIES[e] ?? e)
    .replace(/\s+/g, ' ')
    .trim();
}

export async function getLatestPosts(count = 3): Promise<Post[]> {
  try {
    const res = await fetch(
      `${API}?per_page=${count}&_embed=wp:featuredmedia&_fields=title,excerpt,link,date,_links,_embedded`,
      { signal: AbortSignal.timeout(10_000) },
    );
    if (!res.ok) throw new Error(`WP API ${res.status}`);

    const data = (await res.json()) as any[];
    return data.map((p) => ({
      title:   strip(p.title?.rendered ?? ''),
      excerpt: strip(p.excerpt?.rendered ?? '').slice(0, 180),
      url:     p.link?.replace('cms.ridgemarketing.com', 'ridgemarketing.com') ?? '#',
      date:    (p.date ?? '').slice(0, 10),
      image:   p._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? null,
    }));
  } catch (err) {
    console.warn('[wp] falling back to static posts:', err);
    return FALLBACK.slice(0, count);
  }
}
