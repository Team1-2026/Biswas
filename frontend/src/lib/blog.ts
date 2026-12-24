import { ALL_POSTS } from '@/content/blog';

/**
 * A block of post content. Text fields support simple inline formatting:
 *   **bold**, *italic* and [link text](/path-or-https-url)
 */
export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string };

export interface BlogPost {
  /** URL part: /blog/<slug>. Lowercase words separated by hyphens. */
  slug: string;
  /** Headline shown on the page (the H1). */
  title: string;
  /** One or two sentences shown on the blog list card. */
  excerpt: string;
  /** <title> tag. Falls back to "<title> | Biswas Institute". */
  metaTitle?: string;
  /** Meta description. Falls back to the excerpt. */
  metaDescription?: string;
  /** Focus keyword from the SEO team. */
  focusKeyword?: string;
  category: string;
  author: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  /** YYYY-MM-DD, when the post was last edited. */
  updatedAt?: string;
  /** Path under /public, e.g. /images/blog/my-post.webp */
  coverImage?: string;
  coverAlt?: string;
  /** false = draft: visible in local development only, never on the live site. */
  published: boolean;
  content: BlogBlock[];
}

const SHOW_DRAFTS = process.env.NODE_ENV === 'development';

/** Posts visible in this environment, newest first. */
export function getPosts(): BlogPost[] {
  return ALL_POSTS.filter((p) => p.published || SHOW_DRAFTS).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

/** Published posts only (used for the sitemap). */
export function getPublishedPosts(): BlogPost[] {
  return getPosts().filter((p) => p.published);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = getPosts().filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const rest = others.filter((p) => p.category !== post.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00+05:30`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });
}

export function readingTimeMinutes(post: BlogPost): number {
  const text = post.content
    .map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : ''))
    .join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Turns a heading into an anchor id, e.g. "Exam Tips" -> "exam-tips". */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[*[\]()]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
