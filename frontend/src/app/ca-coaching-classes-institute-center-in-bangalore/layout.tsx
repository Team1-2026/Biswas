import type { Metadata } from 'next';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';

export const metadata: Metadata = buildMetadata(PAGE_SEO.caKerala);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
