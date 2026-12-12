// Blog drafts: Claude writes a draft every day (Apps Script Blog.gs); here a person checks, edits and publishes it.
import { api } from '/common.js';

const app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LANG = { ja: '日本語 (DENKI)', en: 'English', vi: 'Tiếng Việt' };
let a = null; try { a = localStorage.getItem('a'); } catch {}
let state = null, cur = null, msg = '';

async function load(keep) {
  if (!a) { app.innerHTML = '<h1>✍️ Blog</h1><p>Please <a href="/admin.html">log in on the admin page</a> first.</p>'; return; }
  try { state = await api('blogAdmin', {}, a); }
  catch (err) { app.innerHTML = `<h1>✍️ Blog</h1><p class="err">${esc(err.message)}</p><p class="muted">If it says "unknown action", add Blog.gs in Apps Script and publish a New version.</p>`; return; }
  if (keep && cur) { try { cur = (await api('blogGet', { id: cur.id }, a)).post; } catch { cur = null; } }
  render();
}

function render() {
  const s = state;
  const drafts = s.posts.filter(p => p.status === 'draft').length;
  app.innerHTML = `
    <div class="row" style="justify-content:space-between"><h1>✍️ Blog</h1>
      <span class="row"><a class="secondary sm" href="/blog" target="_blank">View blog ↗</a><a class="secondary sm" href="/stats.html">📊 Analytics</a><a class="secondary sm" href="/admin.html">← Admin</a></span></div>
    <p class="muted">Claude writes one draft a day at ${s.hour}:00 (languages in turn) while fewer than ${s.maxDrafts} drafts are waiting.
      Nothing goes live until you press Publish. Topics left: ${Object.entries(s.topicsLeft).map(([l, n]) => `${LANG[l]} ${n}`).join(' · ')}.
      ${s.ai ? '' : '<b class="err">No ANTHROPIC_API_KEY in Apps Script.</b>'}</p>
    ${s.queued ? `<p class="check">⏳ ${s.queued} draft(s) being written… refresh in about 2 minutes.</p>` : ''}
    ${s.lastError ? `<p class="muted">Last problem: ${esc(s.lastError)}</p>` : ''}
    ${msg ? `<p class="check">${esc(msg)}</p>` : ''}

    <div class="panel"><h2>Write a new draft now</h2>
      <div class="row"><select id="g-lang">${Object.entries(LANG).map(([l, n]) => `<option value="${l}">${n}</option>`).join('')}</select>
        <input id="g-kw" placeholder="Keyword (optional, else the next topic)" style="flex:1 1 220px">
        <input id="g-angle" placeholder="Angle (optional)" style="flex:1 1 200px">
        <button class="primary sm" id="gen">Write draft</button></div></div>

    <div class="panel"><h2>Articles (${s.posts.length} · ${drafts} draft${drafts === 1 ? '' : 's'})</h2>
      <div class="list">${s.posts.map(p => `<div class="item ${cur && cur.id === p.id ? 'on' : ''}" data-id="${p.id}">
        <span class="pill ${p.status === 'published' ? 'pub' : 'draft'}">${p.status}</span>
        <span><span class="t">${esc(p.title)}</span><br><span class="m">${LANG[p.lang] || p.lang} · ${esc(p.keyword)} · ${(p.published || p.created).slice(0, 10)}</span></span>
        <span class="m">/blog/${esc(p.slug)}</span></div>`).join('') || '<p class="muted">No articles yet: write the first draft above.</p>'}</div></div>

    ${cur ? editor(cur) : ''}`;

  app.querySelector('#gen').onclick = async e => {
    e.target.disabled = true;
    try {
      const out = await api('blogGenerate', { lang: app.querySelector('#g-lang').value, keyword: app.querySelector('#g-kw').value.trim(),
        angle: app.querySelector('#g-angle').value.trim() }, a);
      msg = `Writing… (${out.queued} in the queue). Refresh in about 2 minutes.`;
    } catch (err) { msg = err.message; }
    load();
  };
  app.querySelectorAll('[data-id]').forEach(el => (el.onclick = async () => {
    cur = (await api('blogGet', { id: el.dataset.id }, a)).post; msg = ''; render();
    app.querySelector('#ed')?.scrollIntoView({ behavior: 'smooth' });
  }));
  if (cur) wireEditor();
}

function editor(p) {
  return `<div class="panel" id="ed"><h2>${p.status === 'published' ? 'Published' : 'Draft'}: edit and check</h2>
    <div class="check"><b>Before publishing, check:</b><ul>
      <li>Every fact is true (prices, what the app does). No invented numbers, studies, quotes or customer stories.</li>
      <li>Fair to other services; no claims about their prices.</li>
      <li>It reads naturally in ${LANG[p.lang] || p.lang}, and the advice is something you would really give.</li>
      <li>Add something only you know: a real tip, your own family story, a photo idea. That is what makes Google (and readers) trust it.</li></ul></div>
    <label>Title (50–65 characters is best: ${p.title.length})<input id="e-title" value="${esc(p.title)}"></label>
    <label>Description for Google (120–155: ${p.desc.length})<input id="e-desc" value="${esc(p.desc)}"></label>
    <label>Address /blog/…${p.status === 'published' ? ' (fixed once published)' : ''}<input id="e-slug" value="${esc(p.slug)}" ${p.status === 'published' ? 'disabled' : ''}></label>
    <label>Article (markdown: ## heading, - list, **bold**, [link](https://…))<textarea id="e-md">${esc(p.md)}</textarea></label>
    <div class="row">
      <button class="secondary sm" id="e-prev">👁 Preview</button>
      <button class="secondary sm" id="e-save">Save</button>
      ${p.status === 'published'
        ? `<a class="secondary sm" href="/blog/${esc(p.slug)}" target="_blank">Open live ↗</a><button class="secondary sm" id="e-unpub">Unpublish</button>`
        : '<button class="primary sm" id="e-pub">✅ Publish</button>'}
      <button class="secondary sm" id="e-del" style="margin-left:auto">Delete</button></div>
    <iframe id="e-frame" hidden title="Preview"></iframe></div>`;
}

function wireEditor() {
  const q = s => app.querySelector(s);
  const fields = () => ({ id: cur.id, title: q('#e-title').value, desc: q('#e-desc').value, md: q('#e-md').value,
                          ...(cur.status === 'published' ? {} : { slug: q('#e-slug').value }) });
  const save = async extra => {
    try { const out = await api('blogSave', { ...fields(), ...extra }, a); msg = extra?.status === 'published' ? 'Published ✓ (live within about 5 minutes)' : extra?.delete ? 'Deleted.' : 'Saved ✓';
          if (extra?.delete) cur = null; await load(!extra?.delete); return out; }
    catch (err) { msg = err.message; render(); }
  };
  q('#e-save').onclick = () => save();
  q('#e-pub') && (q('#e-pub').onclick = () => confirm('Publish this article on the public blog?') && save({ status: 'published' }));
  q('#e-unpub') && (q('#e-unpub').onclick = () => save({ status: 'draft' }));
  q('#e-del').onclick = () => confirm('Delete this article for good?') && save({ delete: true });
  q('#e-prev').onclick = async () => {
    await api('blogSave', fields(), a).catch(() => {});
    const r = await fetch('/api/blog', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k: a, preview: cur.id }) });
    const out = await r.json().catch(() => ({}));
    const f = q('#e-frame'); f.hidden = false;
    f.setAttribute('sandbox', 'allow-same-origin');
    f.srcdoc = out.html || `<p>${esc(out.error || 'Preview failed')}</p>`;
  };
}

load();
