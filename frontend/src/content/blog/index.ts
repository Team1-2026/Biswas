import type { BlogPost } from '@/lib/blog';
import samplePost from './sample-post';

/*
 * HOW TO ADD A BLOG POST
 * 1. Copy sample-post.ts to a new file, e.g. ca-foundation-exam-tips.ts
 * 2. Fill in the fields and write the content blocks.
 * 3. Put the cover image in public/images/blog/ (WebP, about 1200x630).
 * 4. Import the file below and add it to ALL_POSTS.
 * 5. Set `published: true` when the post is ready, then build and restart.
 *
 * Posts with `published: false` are drafts: they show (with a DRAFT badge)
 * when running `npm run dev`, and never appear on the live site.
 */
export const ALL_POSTS: BlogPost[] = [samplePost];
