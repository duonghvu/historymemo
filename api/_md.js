// Small, safe markdown → HTML for blog articles (no dependency). Everything is escaped first, so raw HTML in a draft
// shows as text and can never run. Supports: ## / ### headings, paragraphs, - and 1. lists, > quotes, tables,
// **bold**, *italic*, `code`, [links](https://… or /…). Other link schemes (javascript: etc.) become plain text.

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function inline(text, site) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const u = url.replace(/&amp;/g, '&');
    if (!/^(https?:\/\/|\/)/i.test(u) || /^\/\//.test(u)) return label;
    const own = u.startsWith('/') || (site && u.startsWith(site));
    return `<a href="${esc(u)}"${own ? '' : ' rel="noopener nofollow" target="_blank"'}>${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s;
}

/** Returns { html, headings: [{level, text, id}], faq: [{q, a}] } */
export function markdown(md, site = '') {
  const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [], headings = [], faq = [];
  let i = 0, inFaq = false, lastQ = null;
  const ids = {};
  const idOf = t => { let b = t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9぀-ヿ一-鿿]+/g, '-').replace(/^-|-$/g, '') || 's';
    ids[b] = (ids[b] || 0) + 1; return ids[b] > 1 ? `${b}-${ids[b]}` : b; };
  const para = [];
  const flush = () => {
    if (!para.length) return;
    const text = para.join(' ');
    out.push(`<p>${inline(text, site)}</p>`);
    if (inFaq && lastQ && !lastQ.a) lastQ.a = text;
    para.length = 0;
  };
  while (i < lines.length) {
    const l = lines[i];
    const h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flush();
      const level = Math.min(4, Math.max(2, h[1].length));
      const text = h[2].replace(/#+\s*$/, '').trim();
      const id = idOf(text);
      if (level === 2) { inFaq = /^(faq|よくある質問|câu hỏi thường gặp)/i.test(text); lastQ = null; }
      if (level === 3 && inFaq) { lastQ = { q: text, a: '' }; faq.push(lastQ); }
      headings.push({ level, text, id });
      out.push(`<h${level} id="${esc(id)}">${inline(text, site)}</h${level}>`);
      i++; continue;
    }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) {
      flush();
      const ordered = /^\s*\d/.test(l);
      const items = [];
      while (i < lines.length && /^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*([-*+]|\d+[.)])\s+/, '')); i++; }
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map(x => `<li>${inline(x, site)}</li>`).join('')}</${tag}>`);
      continue;
    }
    if (/^\s*>/.test(l)) {
      flush();
      const q = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
      out.push(`<blockquote>${inline(q.join(' '), site)}</blockquote>`);
      continue;
    }
    if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1] || '')) {
      flush();
      const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      const head = cells(l);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
      out.push(`<div class="table"><table><thead><tr>${head.map(c => `<th>${inline(c, site)}</th>`).join('')}</tr></thead><tbody>` +
        rows.map(r => `<tr>${r.map(c => `<td>${inline(c, site)}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\s*(---|\*\*\*)\s*$/.test(l)) { flush(); out.push('<hr>'); i++; continue; }
    if (!l.trim()) { flush(); i++; continue; }
    para.push(l.trim());
    i++;
  }
  flush();
  return { html: out.join('\n'), headings, faq };
}
