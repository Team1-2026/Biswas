import React from 'react';
import Link from 'next/link';
import { slugifyHeading, type BlogBlock } from '@/lib/blog';

const SAFE_URL = /^(\/(?!\/)|https?:\/\/|mailto:|tel:)/i;

/** Renders **bold**, *italic* and [text](url) inside a text string. */
function renderInline(text: string): React.ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)\s]+\))/g;
  return text.split(pattern).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={i} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const cls = 'text-[#1d4ed8] font-semibold underline underline-offset-2 hover:text-[#0c3974]';
      if (!SAFE_URL.test(href)) return label;
      if (href.startsWith('/')) {
        return (
          <Link key={i} href={href} className={cls}>
            {label}
          </Link>
        );
      }
      return (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {label}
        </a>
      );
    }
    return part;
  });
}

export default function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="space-y-5 text-[15px] sm:text-base leading-relaxed text-slate-700">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'p':
            return <p key={i}>{renderInline(block.text)}</p>;
          case 'h2':
            return (
              <h2
                key={i}
                id={slugifyHeading(block.text)}
                className="scroll-mt-28 pt-4 text-xl sm:text-2xl font-extrabold text-[#0c3974] tracking-tight"
              >
                {renderInline(block.text)}
              </h2>
            );
          case 'h3':
            return (
              <h3
                key={i}
                id={slugifyHeading(block.text)}
                className="scroll-mt-28 pt-2 text-lg sm:text-xl font-bold text-slate-900"
              >
                {renderInline(block.text)}
              </h3>
            );
          case 'ul':
            return (
              <ul key={i} className="list-disc pl-6 space-y-2 marker:text-[#1d4ed8]">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i} className="list-decimal pl-6 space-y-2 marker:font-bold marker:text-[#1d4ed8]">
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </ol>
            );
          case 'quote':
            return (
              <blockquote
                key={i}
                className="border-l-4 border-amber-500 bg-amber-50 rounded-r-xl px-5 py-4 text-slate-800 font-medium italic"
              >
                {renderInline(block.text)}
              </blockquote>
            );
          case 'image':
            return (
              <figure key={i} className="space-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-2xl border border-slate-200 object-cover"
                />
                {block.caption && (
                  <figcaption className="text-center text-xs sm:text-sm text-slate-500">{block.caption}</figcaption>
                )}
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
