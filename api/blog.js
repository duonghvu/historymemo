// Blog pages, rendered here as plain HTML so search engines read them without JavaScript. Cached at Vercel's edge.
//   GET  /blog                  → /api/blog                 list (all languages; ?lang=ja|en|vi filters)
//   GET  /blog/<slug>           → /api/blog?slug=<slug>     one article
//   GET  /sitemap.xml           → /api/blog?sitemap=1       sitemap with the public pages + articles
//   POST /api/blog {k, preview} → admin preview of a draft (blog-admin.html)
import { gas, readBody, isAdmin } from './_lib.js';
import { markdown, esc } from './_md.js';

export const config = { maxDuration: 30 };
const SITE = 'https://historymemo.vercel.app';
const LANGS = ['ja', 'en', 'vi'];

const T = {
  en: { brand: 'HistoryMemo', blog: 'Blog', all: 'All', lead: 'Ideas and how-tos for keeping a life story, in a loved one’s own voice.',
        read: 'Read', min: n => `${n} min read`, cta: 'Your life story, in your own voice.', ctaText: 'One question a day. Talk for a minute or two. It becomes a book your family keeps. The Mini trial is free.',
        start: 'Start the free trial', sample: 'See a sample book', more: 'More articles', ai: 'Written with AI assistance and checked by the HistoryMemo team.',
        none: 'No articles yet.', back: '← All articles', contents: 'Contents', updated: 'Updated' },
  ja: { brand: 'DENKI 伝記', blog: 'ブログ', all: 'すべて', lead: '大切な人の人生を、その人の声で残すためのヒントと方法。',
        read: '読む', min: n => `約${n}分で読めます`, cta: 'あなたの人生を、あなたの声で。', ctaText: '1日1つの質問に、1〜2分話すだけ。ご家族に残る一冊になります。ミニ体験は無料です。',
        start: '無料で話しはじめる', sample: '見本の本を見る', more: 'ほかの記事', ai: 'この記事は AI の支援を受けて作成し、DENKI 編集部が確認しています。',
        none: 'まだ記事はありません。', back: '← 記事一覧', contents: '目次', updated: '更新' },
  vi: { brand: 'HistoryMemo', blog: 'Blog', all: 'Tất cả', lead: 'Gợi ý và cách làm để giữ lại câu chuyện đời người thân, bằng chính giọng nói của họ.',
        read: 'Đọc', min: n => `${n} phút đọc`, cta: 'Chuyện đời bạn, bằng chính giọng của bạn.', ctaText: 'Mỗi ngày một câu hỏi. Kể một hai phút. Thành cuốn sách gia đình giữ mãi. Dùng thử Mini miễn phí.',
        start: 'Bắt đầu dùng thử miễn phí', sample: 'Xem sách mẫu', more: 'Bài viết khác', ai: 'Bài viết được soạn với sự hỗ trợ của AI và được đội ngũ HistoryMemo kiểm tra.',
        none: 'Chưa có bài viết.', back: '← Tất cả bài viết', contents: 'Mục lục', updated: 'Cập nhật' },
};

const CSS = `
body { font-size: 18px; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 16px 0 6px; flex-wrap: wrap; }
.top a.brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink); font-weight: 800; font-size: 20px; }
.top a.brand img { width: 34px; height: 34px; border-radius: 50%; }
.top nav { display: flex; gap: 6px; flex-wrap: wrap; }
.top nav a { text-decoration: none; color: var(--ink); border: 1px solid var(--line); background: var(--card); border-radius: 99px; padding: 6px 13px; font-size: 15px; font-weight: 600; }
.top nav a.on { background: var(--ink); color: #fbf6ee; border-color: var(--ink); }
main.blog { max-width: 720px; padding: 8px 0 60px; }
h1 { font-family: "Iowan Old Style", Georgia, "Hiragino Mincho ProN", "Noto Serif JP", serif; color: var(--red); line-height: 1.25; }
article h2 { margin-top: 1.6em; font-size: 1.35em; } article h3 { margin-top: 1.2em; font-size: 1.1em; }
article p, article li { line-height: 1.75; }
article blockquote { margin: 1em 0; padding: 10px 16px; border-left: 4px solid var(--red); background: var(--card); border-radius: 8px; }
article .table { overflow-x: auto; } article table { border-collapse: collapse; width: 100%; font-size: 16px; }
article th, article td { border: 1px solid var(--line); padding: 8px 10px; text-align: left; vertical-align: top; } article th { background: var(--card); }
article a { color: var(--red); }
.info { color: var(--muted); font-size: 15px; text-transform: none; letter-spacing: 0; } .info a { color: var(--red); }
.toc { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 10px 16px; font-size: 16px; }
.toc summary { font-weight: 700; cursor: pointer; } .toc ol { margin: 8px 0 0; padding-left: 20px; } .toc a { color: var(--ink); }
.cta { background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 20px; margin: 30px 0; text-align: center; box-shadow: 0 8px 30px rgba(90,50,30,.08); }
.cta img { width: 100%; max-width: 420px; height: auto; border-radius: 16px; display: block; margin: 0 auto; }
.cta h2 { color: var(--red); margin: 12px 0 6px; font-family: "Iowan Old Style", Georgia, "Hiragino Mincho ProN", serif; }
.cta a.go { display: inline-block; background: var(--red); color: #fff; padding: 14px 22px; border-radius: 16px; text-decoration: none; font-weight: 800; margin: 8px 4px 0; }
.cta a.alt { display: inline-block; color: var(--ink); padding: 14px 10px; font-weight: 700; }
.list { display: flex; flex-direction: column; gap: 14px; padding: 0; list-style: none; }
.list li { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; }
.list a.t { font-weight: 800; color: var(--ink); text-decoration: none; font-size: 19px; line-height: 1.35; display: block; }
.list p { margin: 6px 0 0; color: var(--muted); font-size: 16px; line-height: 1.5; }
.tag { display: inline-block; font-size: 12px; padding: 1px 8px; border-radius: 99px; background: #eee3d0; margin-right: 4px; }
.note { color: var(--muted); font-size: 14px; font-style: italic; }
footer { color: var(--muted); font-size: 14px; padding: 20px 0 40px; } footer a { color: var(--muted); }`;

const minutes = (md, lang) => Math.max(2, Math.round(String(md || '').length / (lang === 'ja' ? 600 : 1100)));
const date = s => String(s || '').slice(0, 10);

function page({ lang, title, desc, path, body, head = '', robots = 'index,follow' }) {
  const t = T[lang] || T.en;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="${robots}">
<link rel="canonical" href="${SITE}${path}"><link rel="icon" href="/icon-192.png"><link rel="stylesheet" href="/style.css">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${path}">
<meta property="og:site_name" content="${esc(t.brand)}"><meta property="og:image" content="${SITE}/icon-512.png"><meta name="twitter:card" content="summary">
${head}<style>${CSS}</style></head><body><main class="blog">
<div class="top"><a class="brand" href="/blog?lang=${lang}"><img src="/icon-192.png" alt="">${esc(t.brand)} · ${esc(t.blog)}</a>
<nav>${LANGS.map(l => `<a href="/blog?lang=${l}" class="${l === lang ? 'on' : ''}">${{ ja: '日本語', en: 'English', vi: 'Tiếng Việt' }[l]}</a>`).join('')}</nav></div>
${body}
<footer><a href="/story.html?lang=${lang}">${esc(t.brand)}</a> · <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a> · <a href="/tokushoho.html">特定商取引法</a> · Lina &amp; Daichi LLC</footer>
</main><script type="module" src="/exit.js"></script></body></html>`;
}

function cta(lang, src) {
  const t = T[lang] || T.en;
  return `<aside class="cta"><img src="/img/legacy.svg" alt="" width="600" height="400" loading="lazy"><h2>${esc(t.cta)}</h2><p>${esc(t.ctaText)}</p>
    <a class="go" href="/join.html?lang=${lang}&s=${esc(src)}">${esc(t.start)}</a><a class="alt" href="/book.html?sample=${lang}">📖 ${esc(t.sample)}</a></aside>`;
}

function listPage(posts, lang, filtered) {
  const t = T[lang] || T.en;
  const body = `<h1>${esc(t.brand)} ${esc(t.blog)}</h1><p class="info">${esc(t.lead)}</p>
    ${posts.length ? `<ul class="list">${posts.map(p => `<li lang="${p.lang}"><a class="t" href="/blog/${esc(p.slug)}">${esc(p.title)}</a>
      <p>${esc(p.desc)}</p><p class="info">${date(p.published)} · ${esc((T[p.lang] || T.en).min(minutes('x'.repeat(p.words), p.lang)))}
      ${(p.tags || []).map(x => `<span class="tag">${esc(x)}</span>`).join('')}</p></li>`).join('')}</ul>` : `<p>${esc(t.none)}</p>`}
    ${cta(lang, `blog-list-${lang}`)}`;
  return page({ lang, title: `${t.blog} · ${t.brand}`, desc: t.lead, path: filtered ? `/blog?lang=${lang}` : '/blog', body });
}

function postPage(p, related, preview) {
  const lang = LANGS.includes(p.lang) ? p.lang : 'en';
  const t = T[lang];
  const { html, headings } = markdown(p.md, SITE);
  const toc = headings.filter(h => h.level === 2);
  const ld = { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, inLanguage: lang,
    datePublished: p.published || p.created, dateModified: p.updated || p.published || p.created, mainEntityOfPage: `${SITE}/blog/${p.slug}`,
    author: { '@type': 'Organization', name: t.brand, url: SITE }, publisher: { '@type': 'Organization', name: 'Lina & Daichi LLC' } };
  const body = `<p class="info"><a href="/blog?lang=${lang}">${esc(t.back)}</a></p>
    <article><h1>${esc(p.title)}</h1>
    <p class="info">${date(p.published || p.created)}${p.updated && date(p.updated) !== date(p.published) ? ` · ${esc(t.updated)} ${date(p.updated)}` : ''} · ${esc(t.min(minutes(p.md, lang)))}</p>
    ${toc.length > 2 ? `<details class="toc" open><summary>${esc(t.contents)}</summary><ol>${toc.map(h => `<li><a href="#${esc(h.id)}">${esc(h.text)}</a></li>`).join('')}</ol></details>` : ''}
    ${html}
    <p class="note">${esc(t.ai)}</p></article>
    ${cta(lang, `blog-${lang}`)}
    ${related.length ? `<h2>${esc(t.more)}</h2><ul class="list">${related.map(r => `<li><a class="t" href="/blog/${esc(r.slug)}">${esc(r.title)}</a><p>${esc(r.desc)}</p></li>`).join('')}</ul>` : ''}`;
  return page({ lang, title: `${p.title} · ${t.brand}`, desc: p.desc, path: `/blog/${p.slug}`, body,
    head: `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`, robots: preview ? 'noindex' : 'index,follow' });
}

function sitemap(posts) {
  const urls = ['/', '/story.html', '/story.html?lang=ja', '/story.html?lang=vi', '/join.html', '/print.html', '/book.html?sample=en',
    '/book.html?sample=ja', '/book.html?sample=vi', '/blog', '/blog?lang=ja', '/blog?lang=en', '/blog?lang=vi']
    .map(u => `<url><loc>${esc(SITE + u)}</loc></url>`);
  posts.forEach(p => urls.push(`<url><loc>${esc(`${SITE}/blog/${p.slug}`)}</loc><lastmod>${date(p.updated || p.published)}</lastmod></url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export default async function handler(req, res) {
  const q = req.query || {};
  const send = (code, type, body, cache = 'public, s-maxage=300, stale-while-revalidate=86400') => {
    res.setHeader('Content-Type', type); res.setHeader('Cache-Control', cache); res.status(code).send(body);
  };
  try {
    if (req.method === 'POST') {
      const b = readBody(req);
      if (!isAdmin(b.k)) return res.status(401).json({ error: 'unauthorized' });
      const out = await gas('blogGet', { id: String(b.preview || '') });
      if (out.error) return res.status(404).json(out);
      return res.status(200).json({ ok: true, html: postPage(out.post, [], true) });
    }
    if (q.sitemap) {
      const out = await gas('blogList', {}).catch(() => ({}));
      return send(200, 'application/xml; charset=utf-8', sitemap(out.posts || []));
    }
    if (q.slug) {
      const slug = String(q.slug).slice(0, 120);
      const out = await gas('blogPost', { slug });
      if (!out.post) {
        const lang = /^(ja|vi)-/.test(slug) ? slug.slice(0, 2) : 'en';
        return send(404, 'text/html; charset=utf-8', page({ lang, title: 'Not found', desc: '', path: '/blog', robots: 'noindex',
          body: `<h1>404</h1><p><a href="/blog?lang=${lang}">${esc(T[lang].back)}</a></p>${cta(lang, 'blog-404')}` }), 'public, s-maxage=60');
      }
      const list = await gas('blogList', { lang: out.post.lang }).catch(() => ({}));
      const related = (list.posts || []).filter(p => p.slug !== slug).slice(0, 3);
      return send(200, 'text/html; charset=utf-8', postPage(out.post, related, false));
    }
    const lang = LANGS.includes(q.lang) ? q.lang : '';
    const out = await gas('blogList', { lang }).catch(() => ({}));
    return send(200, 'text/html; charset=utf-8', listPage(out.posts || [], lang || 'en', !!lang));
  } catch (err) {
    return send(502, 'text/plain; charset=utf-8', 'Blog is busy, please try again. ' + String(err.message || err).slice(0, 100), 'no-store');
  }
}
