import { countWords, readingMinutes } from '@/lib/article';
import freeTrial from './posts/test-iptv-free-trial';
import fourK from './posts/what-4k-iptv-needs';

/**
 * Blog articles (exactly two). Each lives in ./posts/<slug>.js, written in the
 * light Markdown-style format parsed by lib/article.js.
 * If a slug ever changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [freeTrial, fourK].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug !== undefined && p.slug === slug);
