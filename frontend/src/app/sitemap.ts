import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { GALLERY_CATEGORIES } from '@/lib/galleryData';
import { getPublishedPosts } from '@/lib/blog';

type Entry = {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
};

// Only canonical URLs are listed. Alias routes (/contact, /cma-course,
// /about-biswas, /event-gallery, the Bangalore pages, ...) point their
// canonical tag at these pages, so they are left out on purpose.
const PAGES: Entry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/ca-courses', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/cma-courses', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/ca-bcom-coaching', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/cma-bcom-coaching', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/ca-coaching-classes-in-kerala', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faculty', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/demo-classes', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/about-us', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/contact-us', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/gallery', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = PAGES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));

  const galleryAlbums = GALLERY_CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/gallery/${cat.key}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.4,
  }));

  // Drafts are never listed; each post uses its own last-edited date.
  const blogPosts = getPublishedPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updatedAt || post.publishedAt}T00:00:00+05:30`),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...pages, ...blogPosts, ...galleryAlbums];
}
