import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react';
import BlogShell, { EnquiryButton } from '@/components/blog/BlogShell';
import BlogContent from '@/components/blog/BlogContent';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo';
import {
  formatPostDate,
  getPostBySlug,
  getPosts,
  getRelatedPosts,
  readingTimeMinutes,
} from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

// Only posts known at build time exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const title = post.metaTitle || `${post.title} | ${SITE_NAME}`;
  const description = post.metaDescription || post.excerpt;
  const path = `/blog/${post.slug}`;
  const image = post.coverImage || DEFAULT_OG_IMAGE;

  return {
    title: { absolute: title },
    description,
    keywords: post.focusKeyword ? [post.focusKeyword] : undefined,
    alternates: { canonical: path },
    robots: post.published ? undefined : { index: false, follow: false },
    openGraph: {
      type: 'article',
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: [post.author],
      section: post.category,
      images: [{ url: image, alt: post.coverAlt || post.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = getRelatedPosts(post);

  // Structured data so Google can show the post as an article.
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.metaDescription || post.excerpt,
      image: `${SITE_URL}${post.coverImage || DEFAULT_OG_IMAGE}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      author: { '@type': 'Organization', name: post.author },
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/biswas_icon_only.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      keywords: post.focusKeyword,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    <BlogShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <article>
        <header className="border-b border-slate-200 bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white pt-8 pb-10">
          <div className="mx-auto max-w-3xl space-y-5 px-4 sm:px-6">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <Link href="/" className="transition-colors hover:text-[#1d4ed8]">
                Home
              </Link>
              <span>&gt;</span>
              <Link href="/blog" className="transition-colors hover:text-[#1d4ed8]">
                Blog
              </Link>
              <span>&gt;</span>
              <span className="line-clamp-1 font-bold text-slate-800">{post.title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
                {post.category}
              </span>
              {!post.published && (
                <span className="rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                  Draft: not visible on the live site
                </span>
              )}
            </div>

            <h1 className="text-2xl font-black leading-tight tracking-tight text-[#0c3974] sm:text-4xl">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <User className="h-4 w-4" /> {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> {readingTimeMinutes(post)} min read
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          {post.coverImage && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage}
              alt={post.coverAlt || post.title}
              fetchPriority="high"
              className="mb-10 aspect-[1200/630] w-full rounded-2xl border border-slate-200 object-cover"
            />
          )}

          <BlogContent blocks={post.content} />

          {post.updatedAt && post.updatedAt !== post.publishedAt && (
            <p className="mt-8 text-xs text-slate-500">Last updated on {formatPostDate(post.updatedAt)}</p>
          )}

          {/* Call to action */}
          <aside className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-gradient-to-br from-[#0c3974] to-[#1d4ed8] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="space-y-1">
              <p className="text-lg font-extrabold">Planning your CA or CMA journey?</p>
              <p className="text-sm text-blue-100">Talk to our advisors about batches, fees and admissions.</p>
            </div>
            <EnquiryButton className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-[#0c3974] transition-colors hover:bg-amber-300">
              Enquire Now <ArrowRight className="h-4 w-4" />
            </EnquiryButton>
          </aside>

          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#1d4ed8] hover:text-[#0c3974]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to all articles
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl font-extrabold text-[#0c3974] sm:text-2xl">Related articles</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group space-y-2 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-200 hover:bg-white"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">{p.category}</span>
                  <h3 className="font-extrabold leading-snug text-[#0c3974] group-hover:text-[#1d4ed8]">{p.title}</h3>
                  <p className="text-xs font-semibold text-slate-500">{formatPostDate(p.publishedAt)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </BlogShell>
  );
}
