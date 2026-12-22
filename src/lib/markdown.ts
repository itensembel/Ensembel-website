import { Marked } from 'marked';

// Same file in both repos (website and admin), so the admin preview matches the live post.
// Raw HTML is shown as text and only safe link types are kept.

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const safeHref = (href: string) => (/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href.trim()) ? href.trim() : null);

const marked = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    html({ text }) { return escape(text); },
    // The post title is the page's h1, so headings in the body start at h2.
    heading({ tokens, depth }) {
      const level = Math.min(Math.max(depth, 2), 4);
      return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`;
    },
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens);
      const url = safeHref(href);
      if (!url) return text;
      const external = /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${escape(url)}"${external}>${text}</a>`;
    },
    image({ href, text }) {
      return /^https:\/\//i.test(href) ? `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy">` : escape(text);
    },
  },
});

export const renderMarkdown = (source: string) => marked.parse(source, { async: false });
