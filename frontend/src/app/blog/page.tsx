import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import BlogShell, { EnquiryButton } from '@/components/blog/BlogShell';
import { buildMetadata, PAGE_SEO } from '@/lib/seo';
import { formatPostDate, getPosts, readingTimeMinutes, type BlogPost } from '@/lib/blog';

export const metadata: Metadata = buildMetadata(PAGE_SEO.blog);

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
    >
      <div className="relative aspect-[1200/630] overflow-hidden bg-gradient-to-br from-[#0c3974] to-[#1d4ed8]">
        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <BookOpen className="h-10 w-10 text-white/70" />
          </div>
        )}
        {!post.published && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white">
            Draft
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1d4ed8]">
          {post.category}
        </span>
        <h2 className="text-lg font-extrabold leading-snug text-[#0c3974] group-hover:text-[#1d4ed8]">
          {post.title}
        </h2>
        <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-xs font-semibold text-slate-500">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" /> {formatPostDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {readingTimeMinutes(post)} min read
            </span>
          </span>
          <ArrowRight className="h-4 w-4 text-[#1d4ed8] transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default function BlogPage() {
  const posts = getPosts();

  return (
    <BlogShell>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-[#eaf3fd] via-[#f1f7fe] to-white pt-8 pb-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(29,78,216,0.08),transparent_50%)]" />
        <div className="relative z-10 mx-auto max-w-7xl space-y-5 px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="transition-colors hover:text-[#1d4ed8]">
              Home
            </Link>
            <span>&gt;</span>
            <span className="font-bold text-slate-800">Blog</span>
          </nav>
          <div className="max-w-3xl space-y-3 pt-2">
            <h1 className="text-3xl font-black leading-tight tracking-tight text-[#0c3974] sm:text-4xl lg:text-5xl">
              Biswas Blog
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Exam tips, study strategies, course guides and career advice for CA, CMA and B.Com students from the
              Biswas Institute faculty.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-4 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-[#1d4ed8]" />
            <h2 className="text-xl font-extrabold text-[#0c3974]">Articles coming soon</h2>
            <p className="text-sm text-slate-600">
              Our faculty are writing guides on CA and CMA exams, study plans and careers. Meanwhile, talk to our
              advisors about admissions.
            </p>
            <EnquiryButton className="inline-flex items-center gap-2 rounded-full bg-[#1d4ed8] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0c3974]">
              Enquire Now <ArrowRight className="h-4 w-4" />
            </EnquiryButton>
          </div>
        )}
      </section>
    </BlogShell>
  );
}
