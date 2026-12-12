/**
 * HistoryMemo / DENKI blog: Claude writes one DRAFT article a day (rotating ja → en → vi); a person reviews it on
 * /blog-admin.html and publishes it. Nothing is published automatically.
 * Posts live in "blog.json" in the HistoryMemo Drive folder. Vercel renders /blog and /blog/<slug> (api/blog.js).
 * Ideas from the CatchDiff blog kit, with its known issues fixed: no repeated keywords (used ones are remembered),
 * drafts instead of auto-publish, product facts in one place, larger token budget for Japanese, no fake stats.
 */

const BLOG = {
  LANGS: ['vi', 'ja', 'en'],   // Vietnamese first: the clearest open market
  MAX_DRAFTS: 6,           // no new daily draft while this many are waiting for review
  HOUR: 9,                 // script time zone
  BRAND: { ja: 'DENKI（伝記）', en: 'HistoryMemo', vi: 'HistoryMemo' },
  LANG_NAME: { ja: 'natural, warm Japanese (です/ます)', en: 'clear, warm American English', vi: 'natural, warm Vietnamese (miền Nam/Bắc trung tính)' },
};

// Facts the articles may use. Keep this the ONLY place with prices, so old drafts are easy to check.
const BLOG_FACTS = `- One question a day on the phone; the person answers by talking for 1–3 minutes, on video or voice. No typing.
- Questions walk through a whole life: childhood, school, work, love, family, hard times, what matters now. Family members can add their own questions; gentle AI follow-up questions ("tell me a little more").
- Works in English, Japanese and Vietnamese (questions can also be spoken in Teochew). Big buttons, made for older people, but anyone can use it.
- Recordings and transcripts are kept in the family's private Google Drive folder.
- The result: a biography ordered by life stage, as a digital book and a print-ready A5 PDF with a QR code next to each story that plays the voice. Families can print the PDF at any print shop or an online service; we do not sell printed books.
- Free Mini trial: 12 questions, no card needed: {SITE}/join.html
- Digital book: US$65 / ¥9,800 (tax included) / 1.600.000đ. Keep going after the book: US$6.50 or ¥980 a month.
- Sample book (fictional family): {SITE}/book.html?sample={LANG}
- Made by Lina & Daichi LLC (USA).`;

const BLOG_TOPICS = {
  ja: [
    ['自分史 テンプレート', 'すぐ使える自分史テンプレート（年代別の質問つき）と、話して埋める方法'],
    ['自分史 アプリ 無料', '無料で始められる自分史アプリの選び方：書くタイプと話すタイプの違い'],
    ['自分史 アプリ おすすめ', '目的別の選び方（年表・日記・声で残す）と、親に使ってもらうコツ'],
    ['自分史 書き方 例文', '書き出しの例文と、話した言葉をそのまま文章にする方法'],
    ['自分史 書き方 簡単', '書くのが苦手な人でも、話すだけで自分史ができる方法'],
    ['親の人生 記録 方法', '元気なうちに親の話を残す、具体的な手順'],
    ['祖父母に聞きたい質問', 'そのまま使える質問リスト（子ども時代・仕事・家族）'],
    ['敬老の日 プレゼント 思い出', '物ではなく「声と物語」を贈るという選択'],
    ['母の日 プレゼント 体験型', '一緒に思い出を話す時間を贈る'],
    ['父の日 プレゼント 話を聞く', '無口な父の話を引き出すコツ'],
    ['エンディングノート 書けない', '書けない人のための「話すエンディングノート」'],
    ['終活 動画 残す', '家族に残す動画メッセージの作り方と注意点'],
    ['自分史 費用 比較', '自費出版・聞き書き・アプリの違いと選び方'],
    ['聞き書き とは', '聞き書きの良さと、家族でできる簡単なやり方'],
    ['親 認知症 前に 記録', '記憶が鮮明なうちに残したいこと（やさしい伝え方）'],
    ['昭和 思い出 話 聞く', '昭和の暮らしを親に聞く質問と会話のコツ'],
    ['戦争体験 聞き取り 家族', '重い話を無理なく聞くための配慮'],
    ['家族の歴史 調べ方', '戸籍や写真と、本人の語りを組み合わせる'],
    ['子どもに残す 言葉', '自分の声で子どもに残すメッセージの例'],
    ['孫 祖父母 交流 オンライン', '離れて暮らす祖父母と孫をつなぐ方法'],
    ['自分史 アプリ', 'スマホで自分史を作るアプリの選び方'],
    ['人生の振り返り 質問', '自分の人生を振り返る50の問い（年代別）'],
    ['声 残す 亡くなった後', '「もう一度声を聞きたい」と思う前にできること'],
    ['実家 帰省 親と話すこと', '帰省中に親と話しておきたいテーマ'],
    ['写真 整理 思い出 話', '古い写真をきっかけに思い出を引き出す'],
    ['自分史 本 印刷', '自分史をPDFから本にする方法（ネット印刷・製本）'],
    ['高齢者 スマホ 簡単 アプリ', '高齢の親でも使える、ボタンが大きく迷わないアプリの条件'],
    ['家族 インタビュー やり方', '録音・録画で家族インタビューをするコツ'],
    ['自分史 例文', '自分史の書き出しと構成の例'],
    ['退職 記念 自分史', '定年退職の節目に人生を振り返る'],
    ['在日 家族 歴史 記録', '海外にルーツのある家族の物語を残す'],
    ['プライバシー 家族の記録 安全', '家族の録音を安全に保管するポイント'],
  ],
  en: [
    ['questions to ask grandparents about their life', 'Questions by life stage, plus how to ask the follow-up that opens the real story'],
    ['questions to ask grandparents before they die', 'Gentle, important questions, asked with care and without pressure'],
    ['questions to ask grandparents about their childhood', 'Childhood questions that bring back details and laughter'],
    ['storyworth alternatives', 'How the options differ: writing vs. talking, print vs. digital, languages; a fair guide'],
    ['how to record your parents life story', 'A simple plan that works over a few weeks, by phone'],
    ['questions to ask your grandparents', 'A ready-to-use list by life stage, plus how to ask follow-ups'],
    ['how to record your parents life story', 'A simple step-by-step plan that works over a few weeks'],
    ['StoryWorth alternative for voice', 'Writing vs. speaking: who each approach suits'],
    ['legacy video ideas', 'What to record so your family can hear you again'],
    ['oral history interview at home', 'Equipment, questions and gentle interviewing tips'],
    ['meaningful gift for grandparents', 'Giving the gift of being listened to'],
    ['Mothers Day gift ideas experience', 'Record her story together'],
    ['Fathers Day gift for a dad who has everything', 'Getting a quiet dad to talk'],
    ['how to write a memoir without writing', 'Speak it first, then turn it into a book'],
    ['life story questions for elderly', 'Questions that open up memories without pressure'],
    ['record family history before its too late', 'What to capture first and why'],
    ['questions to ask your mom about her life', 'Childhood to today, in her own words'],
    ['questions to ask your dad about his life', 'Work, choices and lessons'],
    ['immigrant family stories', 'Keeping the story of how your family arrived'],
    ['bilingual family history', 'Recording grandparents in their own language'],
    ['dementia memory book', 'Starting early, kindly, while memories are clear'],
    ['print a memoir from PDF', 'Online and local options to print a family book'],
    ['life review questions', 'Reflecting on your own life by decade'],
    ['ethical will examples', 'Values and wishes to leave your family'],
    ['how to interview a family member', 'Recording tips for phone video and voice'],
    ['what to ask before your parents get older', 'Conversations worth having now'],
    ['memory keeping apps for families', 'How to choose: privacy, ease of use, ownership'],
    ['record your own life story', 'Why it is not only for grandparents'],
    ['Vietnamese family history', 'Recording the stories of the generation that crossed the sea'],
    ['Japanese family history in English', 'Bridging grandparents and grandchildren across languages'],
    ['keep a loved ones voice', 'Why the voice matters as much as the words'],
  ],
  vi: [
    ['quà tặng cha mẹ ý nghĩa', 'Món quà không cần gói: được lắng nghe và giữ lại câu chuyện đời'],
    ['quà tết tặng cha mẹ', 'Tết này tặng cha mẹ điều gì khác? Một cuốn sách bằng chính giọng của cha mẹ'],
    ['quà tặng mừng thọ cha mẹ', 'Mừng thọ ông bà, cha mẹ bằng cuốn sách chuyện đời có giọng nói'],
    ['quà tặng tri ân cha mẹ', 'Tri ân cha mẹ bằng cách hỏi và lắng nghe'],
    ['câu hỏi phỏng vấn ông bà', 'Danh sách câu hỏi theo từng giai đoạn cuộc đời'],
    ['ghi lại chuyện đời cha mẹ', 'Cách bắt đầu đơn giản, mỗi ngày một câu hỏi'],
    ['quà tặng mẹ ý nghĩa', 'Tặng mẹ thời gian được lắng nghe'],
    ['quà tặng bố ý nghĩa', 'Làm sao để bố chịu kể chuyện'],
    ['quà Tết cho ông bà', 'Món quà là câu chuyện của chính ông bà'],
    ['lưu giữ giọng nói người thân', 'Vì sao giọng nói quý như lời kể'],
    ['viết hồi ký không cần viết', 'Kể bằng lời, rồi thành sách'],
    ['lịch sử gia đình người Việt hải ngoại', 'Giữ lại câu chuyện của thế hệ đi trước'],
    ['dạy con cháu tiếng Việt qua chuyện ông bà', 'Nghe chuyện ông bà bằng tiếng mẹ đẻ'],
    ['chuyện xưa của ông bà', 'Hỏi gì về làng quê, chiến tranh, những năm khó khăn (một cách nhẹ nhàng)'],
    ['gia phả và câu chuyện gia đình', 'Ghép gia phả với lời kể của người thân'],
    ['câu hỏi về tuổi thơ của cha mẹ', 'Những câu hỏi mở ra kỷ niệm'],
    ['quay video kỷ niệm gia đình', 'Mẹo quay bằng điện thoại cho người lớn tuổi'],
    ['in sách từ file PDF', 'Cách in cuốn sách gia đình ở tiệm in hoặc trên mạng'],
    ['ứng dụng ghi lại kỷ niệm', 'Chọn ứng dụng: dễ dùng, riêng tư, giữ dữ liệu của mình'],
    ['kể chuyện đời mình cho con cháu', 'Không chỉ dành cho ông bà: ai cũng có câu chuyện'],
    ['người Hoa Triều Châu ở Việt Nam', 'Ghi lại câu chuyện gia đình bằng tiếng Tiều'],
    ['trước khi quá muộn', 'Những điều nên hỏi cha mẹ khi còn có thể'],
    ['ngày của mẹ quà gì', 'Một món quà không cần gói'],
    ['phỏng vấn người thân tại nhà', 'Cách hỏi và lắng nghe nhẹ nhàng'],
    ['người Việt ở Nhật giữ chuyện gia đình', 'Cha mẹ ở quê, con cháu ở Nhật: giữ lại câu chuyện qua hai ngôn ngữ'],
    ['con cháu không nói được tiếng Việt', 'Khi cháu không hiểu tiếng Việt: câu chuyện của ông bà vẫn đến được với cháu'],
    ['ghi lại chuyện vượt biên của ông bà', 'Hỏi về những năm khó khăn một cách tôn trọng, khi người kể sẵn lòng'],
    ['quà cho cha mẹ ở Việt Nam từ nước ngoài', 'Món quà con ở xa có thể tặng: được lắng nghe mỗi ngày'],
    ['video ông bà kể chuyện ngày xưa', 'Quay bằng điện thoại, giữ lại gương mặt và giọng nói'],
  ],
};

function blogFile_() {
  const root = DriveApp.getFolderById(prop_('ROOT_ID'));
  const it = root.getFilesByName('blog.json');
  return it.hasNext() ? it.next() : root.createFile('blog.json', JSON.stringify({ posts: [], used: {} }), 'application/json');
}
function blogRead_() {
  try { return Object.assign({ posts: [], used: {} }, JSON.parse(blogFile_().getBlob().getDataAsString())); }
  catch (err) { return { posts: [], used: {} }; }
}
function blogWrite_(b) { blogFile_().setContent(JSON.stringify(b)); }
function blogMeta_(p) {
  return { id: p.id, slug: p.slug, lang: p.lang, title: p.title, desc: p.desc, tags: p.tags || [], status: p.status,
           created: p.created, published: p.published || '', updated: p.updated || '', keyword: p.keyword || '',
           words: String(p.md || '').length };
}

function blogSlug_(title, lang) {
  let s = String(title || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (s.length > 70) s = s.slice(0, 70).replace(/-[^-]*$/, '');   // cut at a word boundary
  if (s.length < 8) s = `${lang}-${Utilities.formatDate(new Date(), 'UTC', 'yyyyMMdd-HHmm')}`;
  return lang === 'en' ? s : `${lang}-${s}`.replace(new RegExp(`^${lang}-${lang}-`), `${lang}-`);
}

/** Next topic for a language that has not been used yet, or null when the list is used up. */
function blogTopic_(b, lang) {
  const t = (BLOG_TOPICS[lang] || []).find(x => !b.used[`${lang}:${x[0]}`]);
  return t ? { keyword: t[0], angle: t[1] } : null;
}

/** Ask Claude for one article draft. Returns the saved post. */
function blogGenerate_(lang, keyword, angle) {
  if (!prop_('ANTHROPIC_API_KEY')) throw new Error('Add ANTHROPIC_API_KEY in Script properties');
  const b = blogRead_();
  let topic = keyword ? { keyword: String(keyword).slice(0, 120), angle: String(angle || '').slice(0, 200) } : blogTopic_(b, lang);
  if (!topic) throw new Error(`All ${lang} topics are used: add more in Blog.gs (BLOG_TOPICS) or type a keyword`);
  const site = CONFIG.APP_URL;
  const brand = BLOG.BRAND[lang];
  const others = b.posts.filter(p => p.status === 'published' && p.lang === lang).slice(-15)
    .map(p => `- ${p.title}: ${site}/blog/${p.slug}`).join('\n');
  const system = `You write helpful, honest articles for ${brand} (${site}), a phone app that helps families record a life story ` +
    'in the person\'s own voice. Readers are adult children and grandchildren, and older people themselves. ' +
    'You never invent statistics, studies, quotes, customer stories or reviews, and you never state competitors\' prices or features as facts.';
  const user = `Write an article in ${BLOG.LANG_NAME[lang]}.
Primary keyword (search intent to answer): "${topic.keyword}"
Angle: ${topic.angle || '(your choice, practical)'}

${brand} facts you may use (only these; mention ${brand} naturally 2–4 times, never pushy):
${BLOG_FACTS.replace(/\{SITE\}/g, site).replace(/\{LANG\}/g, lang)}

Requirements:
- Answer the search intent in the first paragraph. No "In today's world…" openings.
- 900–1200 words (Japanese: 2500–3500 characters). 4–7 sections with ## headings, ### where useful.
- Practical: concrete steps, example questions people can use as they are, gentle tips for sensitive topics.
- One short markdown table if it truly helps (comparison of approaches, not of named competitors' prices).
- If you mention other approaches (writing a memoir, hiring an interviewer, other apps such as StoryWorth or Remento), keep it fair and general.
- An FAQ section at the end with 3–4 questions (## FAQ / ## よくある質問 / ## Câu hỏi thường gặp, each question as ###).
- End with one calm call to action to try the free Mini trial: ${site}/join.html?s=blog-${lang}&lang=${lang}
- Links only to ${site} pages listed above or these related articles:
${others || '(none yet)'}

Return ONLY JSON: {"title": "50–65 characters, includes the keyword", "slug": "short-english-words-with-hyphens",
"description": "meta description, 120–155 characters", "tags": ["2–4 short tags"], "markdown": "the full article"}`;
  const out = parseJsonObject_(claude_(system, user, 8000));
  if (!out || !out.title || !out.markdown) throw new Error('The AI answer could not be read, please try again');
  let slug = blogSlug_(out.slug || out.title, lang);
  if (lang !== 'en' && !slug.startsWith(lang + '-')) slug = `${lang}-${slug}`;
  while (b.posts.some(p => p.slug === slug)) slug = `${slug}-${rand_().slice(0, 4)}`;
  const now = new Date().toISOString();
  const post = { id: 'b' + rand_(), slug, lang, title: String(out.title).slice(0, 120), desc: String(out.description || '').slice(0, 200),
                 tags: (out.tags || []).map(String).slice(0, 4), md: String(out.markdown), status: 'draft', created: now,
                 keyword: topic.keyword, ai: true };
  b.posts.push(post);
  b.used[`${lang}:${topic.keyword}`] = now.slice(0, 10);
  blogWrite_(b);
  return post;
}

/** From hourly(): one draft a day at BLOG.HOUR, languages in turn, unless enough drafts are waiting. */
function blogDaily_() {
  if (!prop_('ANTHROPIC_API_KEY')) return 0;
  const tz = Session.getScriptTimeZone();
  const today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  if (Number(Utilities.formatDate(new Date(), tz, 'H')) !== BLOG.HOUR || prop_('BLOG_DAY') === today) return 0;
  PropertiesService.getScriptProperties().setProperty('BLOG_DAY', today);
  const b = blogRead_();
  if (b.posts.filter(p => p.status === 'draft').length >= BLOG.MAX_DRAFTS) return 0;
  const n = Number(prop_('BLOG_N') || 0);
  for (let i = 0; i < BLOG.LANGS.length; i++) {
    const lang = BLOG.LANGS[(n + i) % BLOG.LANGS.length];
    if (!blogTopic_(b, lang)) continue;
    PropertiesService.getScriptProperties().setProperty('BLOG_N', String(n + i + 1));
    blogGenerate_(lang);
    return 1;
  }
  return 0;
}

// Public (Vercel api/blog.js, server-to-server): published posts only.
SERVER.blogList = req => {
  const lang = BLOG.LANGS.indexOf(req.lang) >= 0 ? req.lang : '';
  return { ok: true, posts: blogRead_().posts.filter(p => p.status === 'published' && (!lang || p.lang === lang))
    .sort((a, c) => (a.published < c.published ? 1 : -1)).map(blogMeta_) };
};
SERVER.blogPost = req => {
  const p = blogRead_().posts.find(x => x.slug === String(req.slug || '') && x.status === 'published');
  return p ? { ok: true, post: Object.assign(blogMeta_(p), { md: p.md }) } : { error: 'not found' };
};

// Admin (blog-admin.html).
ADMIN.blogAdmin = () => {
  const b = blogRead_();
  const left = {};
  BLOG.LANGS.forEach(l => (left[l] = (BLOG_TOPICS[l] || []).filter(x => !b.used[`${l}:${x[0]}`]).length));
  return { ok: true, posts: b.posts.slice().sort((a, c) => (a.created < c.created ? 1 : -1)).map(blogMeta_), topicsLeft: left,
           ai: !!prop_('ANTHROPIC_API_KEY'), queued: JSON.parse(prop_('BLOG_QUEUE') || '[]').length,
           lastError: prop_('BLOG_ERROR') || '', maxDrafts: BLOG.MAX_DRAFTS, hour: BLOG.HOUR };
};
ADMIN.blogGet = req => {
  const p = blogRead_().posts.find(x => x.id === req.id);
  return p ? { ok: true, post: Object.assign(blogMeta_(p), { md: p.md }) } : { error: 'not found' };
};
// Writing takes ~1 minute: queue it and run it from a one-off trigger, so the admin page doesn't time out.
ADMIN.blogGenerate = req => {
  if (!prop_('ANTHROPIC_API_KEY')) return { error: 'Add ANTHROPIC_API_KEY in Script properties' };
  const lang = BLOG.LANGS.indexOf(req.lang) >= 0 ? req.lang : 'en';
  const queue = JSON.parse(prop_('BLOG_QUEUE') || '[]').slice(-4);
  queue.push({ lang, keyword: String(req.keyword || '').slice(0, 120), angle: String(req.angle || '').slice(0, 200) });
  PropertiesService.getScriptProperties().setProperty('BLOG_QUEUE', JSON.stringify(queue));
  try {
    if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'blogLater')) {
      ScriptApp.newTrigger('blogLater').timeBased().after(10 * 1000).create();
    }
  } catch (err) { return { error: 'trigger: ' + err }; }
  return { ok: true, queued: queue.length };
};

function blogLater() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'blogLater').forEach(t => ScriptApp.deleteTrigger(t));
  const props = PropertiesService.getScriptProperties();
  const queue = JSON.parse(prop_('BLOG_QUEUE') || '[]');
  props.setProperty('BLOG_QUEUE', '[]');
  queue.forEach(q => {
    try { blogGenerate_(q.lang, q.keyword, q.angle); }
    catch (err) { Logger.log('blog: ' + err); props.setProperty('BLOG_ERROR', new Date().toISOString().slice(0, 16) + ' ' + String(err.message || err)); }
  });
}
ADMIN.blogSave = req => {
  const b = blogRead_();
  const p = b.posts.find(x => x.id === req.id);
  if (!p) return { error: 'not found' };
  if (req.delete) { b.posts = b.posts.filter(x => x !== p); blogWrite_(b); return { ok: true, deleted: true }; }
  if (req.title !== undefined) p.title = String(req.title).trim().slice(0, 120);
  if (req.desc !== undefined) p.desc = String(req.desc).trim().slice(0, 200);
  if (req.md !== undefined) p.md = String(req.md);
  if (Array.isArray(req.tags)) p.tags = req.tags.map(String).slice(0, 4);
  if (req.slug && p.status !== 'published') {
    const s = String(req.slug).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
    if (s && !b.posts.some(x => x !== p && x.slug === s)) p.slug = s;
  }
  if (req.status === 'published' && p.status !== 'published') { p.status = 'published'; p.published = new Date().toISOString(); }
  if (req.status === 'draft') p.status = 'draft';
  p.updated = new Date().toISOString();
  blogWrite_(b);
  return { ok: true, post: blogMeta_(p) };
};
