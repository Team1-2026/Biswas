import type { Metadata } from 'next';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { GALLERY_CATEGORIES } from '@/lib/galleryData';

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = GALLERY_CATEGORIES.find((c) => c.key === category);
  if (!cat) return buildMetadata(PAGE_SEO.gallery);
  return buildMetadata({
    title: `${cat.title} - Gallery`,
    description: cat.description || PAGE_SEO.gallery.description,
    path: `/gallery/${cat.key}`,
    keywords: PAGE_SEO.gallery.keywords,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
