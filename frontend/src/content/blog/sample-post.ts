import type { BlogPost } from '@/lib/blog';

// Template post. It stays a draft (published: false), so it never shows on
// the live site. Copy this file to start a new post.
const post: BlogPost = {
  slug: 'sample-post',
  title: 'Sample Blog Post: How a Post Looks on the Biswas Website',
  excerpt:
    'This is a template post. Copy this file to create a new blog post, replace the text, and set published to true when it is ready.',
  metaTitle: 'Sample Blog Post | Biswas Institute',
  metaDescription:
    'Template post showing the layout of a Biswas Institute blog post. Replace this text with the SEO meta description for the real post.',
  focusKeyword: 'sample keyword',
  category: 'CA Course',
  author: 'Biswas Institute',
  publishedAt: '2026-12-24',
  coverImage: '/images/campus_hero_hd.webp',
  coverAlt: 'Biswas Institute campus',
  published: false,
  content: [
    {
      type: 'p',
      text: 'This first paragraph is the introduction. Keep it short and include the **focus keyword** naturally. You can also add [links to other pages](/ca-courses) on the website.',
    },
    { type: 'h2', text: 'Section heading (H2)' },
    {
      type: 'p',
      text: 'Each section starts with an H2 heading. Paragraphs support **bold**, *italic* and [external links](https://www.icai.org).',
    },
    { type: 'h3', text: 'Sub-heading (H3)' },
    {
      type: 'ul',
      items: [
        'Bullet points use a "ul" block',
        'Each item is one string',
        'Inline **formatting** works here too',
      ],
    },
    {
      type: 'ol',
      items: ['Numbered steps use an "ol" block', 'They are numbered automatically'],
    },
    {
      type: 'quote',
      text: 'A quote block, for a key takeaway or a student testimonial.',
    },
    {
      type: 'image',
      src: '/images/campus_hero_hd.webp',
      alt: 'Describe the image for search engines and screen readers',
      caption: 'Optional caption shown under the image.',
    },
    { type: 'h2', text: 'Conclusion' },
    {
      type: 'p',
      text: 'End with a short summary. Every post automatically shows an enquiry button and related posts below the content.',
    },
  ],
};

export default post;
