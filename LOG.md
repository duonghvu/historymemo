# HistoryMemo: project log

No secrets in this file. Keys and passwords live only in Vercel env vars and Apps Script Script properties.

## Live setup (as of 2026-11-14)

| Piece | Where | Notes |
|---|---|---|
| Code | https://github.com/duonghvu/historymemo (private), branch `main` | Push to `main` → Vercel deploys automatically (~30 s) |
| Web app + API | https://historymemo.vercel.app | `GET /api/config?check=1` shows which settings are present (admin key only as a fingerprint) |
| Backend | Google Apps Script project **HistoryMemo**, owner `dvu@linadaichiagency.com` (Google Workspace) | Web app: Execute as Me, access Anyone. URL is Vercel's `GAS_URL` |
| Storage | Shared Drive `0ALVZ7V3tp2XCUk9PVA` → `HistoryMemo/<name> (<id>)/` | Set in `CONFIG.SHARED_DRIVE_ID` |
| AI | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY` in Apps Script Script properties | `storytellers` reports `ai: true, stt: true` |
| Vercel env | `GAS_URL`, `GAS_SECRET`, `ADMIN_KEY`, `SESSION_SECRET`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` | Not set: `GOOGLE_CLIENT_ID`, `ADMIN_EMAILS` (Google sign-in off; private links + ADMIN_KEY) |
| Storytellers | Hoang Vu (`s99dc116b`), vi + teo, 2/day at 8:00 and 19:00, America/Chicago, 1 family member | Phone sets the time zone on first open |

## How to update
- **Web / API:** commit + push to `main`. Run `npm test` first (CI is paused, see `ci/README.md`).
- **Apps Script:** paste `apps-script/Code.gs` (and `Questions.gs` / `appsscript.json` if changed) → ⌘S →
  **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**.
  Never "New deployment": it makes a new URL, and Vercel's `GAS_URL` must then be changed and redeployed
  (this happened once on 2026-11-14).
- **VAPID keys:** never regenerate. Phones that already subscribed would stop getting reminders.

## Timeline
- **v0.3** (zip): 56 life questions → AI life timeline → diary; Google Doc book; ffmpeg video book.
- **v0.4** `a0dd647`: question Sheet per storyteller (family adds questions in any language → translated,
  repeat-checked, asked next; "Ask again"; typed transcripts); AI follow-ups (Chris Voss style; 1/day, 2 deep,
  pause after 2 skips); Skip / "Enough for today"; recordings saved on the phone first; chunked resumable Drive
  uploads; server tracks uploads (recovered / lost / missing → re-ask); Shared Drive storage.
- `dc29038`: Apps Script loads `Code.gs` before `Questions.gs` → `LIFE_TOTAL` moved to `Questions.gs` (setup crashed with `THEMES is not defined`).
- `e750d6f`: `/api/config?check=1` settings check.
- `b5a4791`: trim env values (ADMIN_KEY had been pasted with a trailing newline → every admin call 401).
- `1584994`: delete storyteller; Create button can't double-submit (~20 s create made duplicates);
  time zones validated ("Central US" silently became GMT); `tryLock` → JSON "busy" instead of HTML crash page;
  read-only admin calls skip the lock.
- `bc7faf5`: reminders follow the phone's time zone (sent on every app open).
- Cleanup: deleted duplicate Hoang Vu `se80d4e82` and test storyteller `s1c47b896` (folders in Shared Drive trash).
- VAPID keys added to Vercel → reminders possible once the iPhone turns them on.

### 2026-11-15
- `7c1a8df` camera/mic help screen (in-app browser / denied / busy / no camera) instead of one error line.
- `a00dbe2` simpler storyteller flow: language (one tap, skipped if admin set it) → question → Record →
  camera opens → 3-2-1 → recording → Send / Retake. Pace, rotation, video/voice now only on the admin page;
  "when did this happen" chips removed; reminders offered after the first story.
- `81c15b7` Android Chrome + app permission steps; grey diagnostic line on the help screen; recordings stopped
  within ~1 s are empty → "too short, try again".
- `e8115d7` languages chosen on the admin page load directly (server and phone); question shown in each of the
  storyteller's languages; read aloud automatically, big "Hear again" (pulses if the phone blocked sound).
- `d23e4b2` one-time "tap Allow" screen before the phone's camera pop-up; already blocked → straight to the fix.
- Checked live in headless Chrome (test storytellers created and deleted): countdown + recording work
  (5 s ≈ 276 KB), denied permission shows the help screen, admin languages skip the picker.
- Both test phones (iPhone + Android, opened from the Home Screen icon) said "blocked" without asking:
  a saved "Don't allow" on the phone. Fix is in phone settings (steps on the help screen). Not yet confirmed fixed.
- Trial posters (US Letter, cream/red app colours, sample app screens, privacy/GDPR footer, contact
  dvu@linadaichiagency.com): https://claude.ai/artifact/G3orczVQJTPaMtdz9crLZr (private until shared).
  Trilingual, English, Vietnamese published; Japanese written but NOT yet published.
- Optional: Apps Script `Code.gs` has the server-side "app language from story languages" change; paste + New version
  when convenient (the phone already handles it).

### 2026-11-15 (later)
- Japanese poster published; one-page flyers EN, VI (Letter) and JA (A4, tax-incl. yen prices: digital ¥9,800,
  book set ¥19,800, extra copy ¥5,500, premium ¥39,800, mini ¥4,980, continue ¥980/mo; monitor price ¥12,800).
- `043a387` privacy consent: ONE screen before the first recording (merged with the camera "tap Allow" hint), or none
  if the family ticks consent on the admin page; `public/privacy.html` (en/vi/ja). Checked live in headless Chrome.
  Apps Script needs the new `Code.gs` (+ New version) to store consent server-side; until then the phone keeps it.
- Payments: Lemon Squeezy prohibits physical goods (printed book) → use Stripe (Payment Links) instead.

## Paused here (2026-11-15), to do next
1. Publish the Japanese poster (`Poster-JA.dc.html`, already written in the session scratchpad; rewrite if gone).
2. DONE: consent + legal pages (privacy, data-protection/GDPR, terms, disclaimer) for **Lina & Daichi LLC**, contact
   dvu@linadaichiagency.com, modelled on catchdiff.com. Still to do: paste Code.gs into Apps Script (New version);
   特定商取引法 page before selling in Japan (needs address + phone); lawyer review before public launch.
3. Confirm camera works on both test phones after resetting the permission.
4. Fill poster placeholders ([NUMBER] families, QR) before printing.

## Not yet verified live
- iPhone: recording, saving on the phone, resumable upload to Drive (can Safari read Drive's `Range` header?).
- Real Google Sheet sync, folder/Sheet sharing to the family member inside the Shared Drive (needs external sharing allowed).
- Transcripts + AI follow-up on a real story; push notification on the iPhone.

## Next ideas
- Cloudflare R2 upload → auto-move to Drive (removes the owner token from phones).
- YouTube-style interview film (titles, subtitles from transcripts, chapters).
- Batch the hourly job past ~60 storytellers (6-minute execution limit).
- Re-enable CI (`ci/check.yml`) with a token that has the `workflow` scope.

## 2026-11-15: digital only, print-ready book, sample books
- Digital products only, sold through Lemon Squeezy (Merchant of Record). No printed books are sold; the digital book includes an A5 print-ready PDF the family prints themselves (Lulu, 製本直送.com, any local shop). Guide: /print.html.
- /book.html renders the print-ready book (A5, chapters in life order, QR code per story). Real book: admin → 🖨️ Print-ready book (Apps Script action `bookData`; AI chapters are saved to `chapters.json` when "Book with AI-written chapters" runs). Samples (fictional families): /book.html?sample=en|vi|ja and /samples/book-*.pdf (rendered with headless Chrome from the mock server).
- /tokushoho.html (特定商取引法) live. Flyers on the canvas reworked: printed-book cards → "print it yourself" with the PDF; JA flyer links the 特定商取引法 page.
- Needs the new Code.gs in Apps Script (New version) for `bookData`.
- One trilingual flyer `marketing/posters/Flyer-One.dc.html` (★ board on the canvas): EN / JA / VI, free trial $0·¥0, digital book US$[PRICE]·¥9,800·[GIÁ], keep going US$[PRICE]/mo·¥980, "we show you how to print the PDF; we don't sell printed books". Purpose: demand test (count emails/scans per location).
- Paused here (2026-11-15). Next: fill US$/VND prices + two QR codes (sample → /book.html?sample=en, join → email or a sign-up form); paste new Code.gs + New version (bookData, consent, book AI note); set up Lemon Squeezy store (tax-inclusive prices); confirm camera on both phones.

## 2026-11-18: flyers with real QR codes, Join page, DENKI
- `tools/qr.py`: dependency-free QR generator (byte mode, EC M, v1–6); codes checked with macOS CoreImage.
- Print-ready flyer PDFs in `marketing/print/`: `HistoryMemo-flyer-EN-JA-VI-letter.pdf` (One flyer) and `DENKI-flyer-JA-A4.pdf` (Japanese, brand **DENKI 伝記**). QR: sample book + join form.
- `/join.html` (en/ja/vi) → `/api/join` (honeypot, 5/hour/IP, validation) → Apps Script `SERVER.joinInterest` → sheet "HistoryMemo – trial sign-ups" in the HistoryMemo folder (`JOIN_SHEET_ID`). Admin shows the count (`signups`). Needs the new Code.gs as a New version; until then the form falls back to an email link.
- English sample book is now fully English (Bà Lan answers in English); Vietnamese sample stays Vietnamese.
- The design canvas is now shared publicly, so republishing from here was blocked; flyer sources in `marketing/posters/` are newer than the canvas.
- Flyer links (public): https://historymemo.vercel.app/flyers/historymemo-flyer.pdf (EN/JA/VI, Letter) and https://historymemo.vercel.app/flyers/denki-flyer-ja.pdf (DENKI, A4). Regenerate: headless Chrome `--print-to-pdf` of `marketing/posters/Flyer-One.dc.html` / `Flyer-JA.dc.html` (they carry `@page` size, margin 0), copy into `public/flyers/`.
- Paused here (2026-11-18). Next: paste new Code.gs + New version (join sign-ups, bookData, consent); print flyers and count sign-ups; Lemon Squeezy store; camera check on both phones.

## 2026-11-18 (later): for anyone, Mini trial, emotional story page
- Message is now for anyone ("Your life story, in your own voice" / 「あなたの人生を、あなたの声で。」 / "Chuyện đời bạn, bằng chính giọng của bạn."), not only parents.
- **Mini trial:** join page → `trialAccount_` creates a storyteller with `trial: 'mini'` (12 life questions `MINI`, then a "12 stories saved" screen). One per email, `CONFIG.TRIAL_MAX` = 50 total, 5 sign-ups/hour/IP. The private link is shown once on the thanks page (with QR); it is never re-sent for an existing email. Sheet column "Mini trial account" = storyteller id.
- `/story.html`: emotional landing page (en / ja = DENKI 伝記 / vi) with the animated illustration `public/img/legacy.svg`.
- Flyers reworked with the same message and a still of the illustration; PDFs re-exported to `public/flyers/` (QR verified).
- Needs the new Code.gs as a New version (joinInterest, trial, signups, bookData).

## 2026-11-18 (evening): Apps Script live, analytics, exit survey
- User pasted the new Code.gs (New version). Checked live: a join sign-up returns a private Mini-trial link; the same email again → "already has a trial". The test account "ZZ Test (delete me)" (claude-test@example.com) must be deleted on the admin page + its 2 sheet rows.
- Trial limit now counts the trial accounts that exist (not a counter), so deleting the test trial frees its place: 50 real trials.
- Analytics: `public/exit.js` on story/join/print/sample-book pages sends one anonymous visit (`/api/track` → `SERVER.visit`, tab "Visits" in the sign-up spreadsheet). No cookie, no IP stored; daily visitor code = sha256(IP|UA|date|GAS_SECRET). Admin → 📊 Analytics (`/stats.html`, action `analytics`): visitors/day, sign-ups/day, funnel (story → join → sign-up → first story → 12 done), sources (QR `s=`), pages, countries, devices, referrers, trial users table, exit reasons.
- Exit survey ("Before you go", en/ja/vi): mouse leaves the window (computer), coming back to the tab or 60 s (phone), or the "Not for you? Tell us why" link. Reasons cost / trust / no need / later / other + words + optional email with consent for ONE reminder in 1 week or 1 month (tab "Exit survey"; `remindExit_` in `hourly`, email includes the LLC address). Not shown after a sign-up.
- Privacy + data-protection pages describe visit counts and the survey.
- Needs Code.gs pasted again (New version) for visit / exitSurvey / analytics / reminders.

## 2026-12-12: blog (AI drafts, human review), SEO basics
- Ported the idea of the CatchDiff blog kit (blog-system-kit.zip: Next.js + Supabase + auto-publish) to this stack, fixing its listed issues.
- `apps-script/Blog.gs` (NEW FILE in Apps Script): `BLOG_TOPICS` (ja 28 / en 26 / vi 20 keyword+angle), `BLOG_FACTS` (the only place with prices), `blogGenerate_` (Claude, JSON, 8000 tokens, no invented stats/quotes/competitor prices), used keywords remembered (never repeated), posts in Drive `blog.json`. Daily draft at 9:00 from `hourly()` (languages in turn, paused while 6 drafts wait). Admin "Write draft" is queued and runs from a one-off trigger (`blogLater`) so the request never times out.
- Nothing auto-publishes: `/blog-admin.html` (admin key) lists drafts, edit title/description/slug/markdown, preview, publish/unpublish/delete, with a fact-check checklist.
- `api/blog.js` renders `/blog`, `/blog/<slug>` and `/sitemap.xml` (rewrites in vercel.json and dev/server.mjs) as server HTML, edge-cached 5 min; BlogPosting JSON-LD, canonical, OG tags, CTA to the trial (`s=blog-<lang>`). `api/_md.js` = escape-first markdown (raw HTML and javascript: links can't run). `public/robots.txt` added.
- Analytics: blog visits tracked (page "blog", article in the new "Blog article" column); stats page shows most-read articles. Story page links to the blog.
- Google Analytics NOT added (cookies → consent banner, and the privacy pages promise no tracking cookies). Use Google Search Console instead (needs the user's verification code).
- To go live: add Blog.gs in Apps Script (+ → Script → "Blog"), paste Code.gs again, New version.

## 2026-12-12 (later): direction + "why us"
- Market check: Japan already has talk-to-book services (語りAI物語, おもいのこえ, TADOROOTS STORY, kotory); none in Vietnamese; Remento is English/Spanish only. Decision: lead with Vietnamese / mixed-language families; DENKI in Japan on differentiation. Details in TODO.md "Decision 2026-12-12".
- Story page: new "Made for families like yours" section (en/ja/vi): languages, video, family questions, book with the real voice (QR), data stays with the family. Wording kept accurate: chapters can be in the reader's language; transcripts stay as spoken.
- Blog: daily drafts start with Vietnamese; 5 new Vietnamese topics (Vietnamese in Japan, grandchildren who don't speak Vietnamese, gifts from abroad, video of grandparents).

## 2026-12-12 (end): name, domain and keyword research (no code changes)
- Domains: historymemo.com for sale ($495, Nameify); free: history-memo.com, historymemo.app, denkistory.com/.jp, denkibook.com/.jp, talistory.com, kotostory.com. Registrar: Cloudflare/Porkbun ~$10–11/yr .com with free WHOIS privacy (GoDaddy renews ~$23); .jp needs a Japanese address (user has one), use WHOIS公開代行.
- Naming: user wants 2 syllables (like Tesla/Apple), not confusable with the History Channel. Candidates Tali (talistory.com) and Koto (kotostory.com); rejected Kiko (Kiko Stories app) and Tellu (Tellu care tech / Tellus app). tali.com = active Windows software since 1996. No decision yet; trademark check (J-PlatPat/USPTO classes 9, 41, 42) is the user's.
- Payments later: Stripe Managed Payments (merchant of record, +3.5%) or Lemon Squeezy (~5% + 50¢).
- AI/UGC rules: label AI content; never fake customers or reviews (FTC 2024 rule, Japan ステマ規制, EU AI Act Art. 50 from Aug 2026).
- App stores: small market. StoryCorps 100K+ (Play), Storied 50K+, ファミリスト 10K+, Forevermore 780 ratings; "Memoir: Record Your Life Story" (6 ratings) ranks #2 for "memoir". Easy keywords: memoir, voice memoir, record life story, 自分史 声 (ストーリア, 0 ratings), hồi ký (no memoir app). Avoid "life story" (games).
- AI search answers come from Storyworth/Remento/Storii comparison blogs and Reddit; none covers Vietnamese/Japanese. Plan: comparison pages + Reddit/Facebook answers. Real search volumes need Google Ads Keyword Planner (user).

## 2026-12-13: accessibility check for older users (no code changes)
- Question: is the app easy for older people with poor hearing and little patience? Reviewed `app.js`: question shown as 32px text and read aloud (rate 0.85, "Hear again" pulses if sound is blocked); no login; one big button per screen; a story = 3 taps (Record → Stop → Send) plus a 3-2-1 countdown.
- Weak points: the review screen after Stop (extra step, risk of a wrong tap); push reminders are easy to miss; read-aloud volume depends on media volume; 3-minute timer can feel like pressure.
- Proposed "easy mode" per storyteller (admin setting): Stop sends at once with a 5-second "record again"; bigger text + "turn sound up" hint; "even 30 seconds is enough"; tip for families to do the first story together. Waiting for the user's go-ahead.

## 2026-12-26: iPhone bookmark / home-screen icon lost the account
- Cause: `home()` in `app.js` replaced the address with `/`, removing `?k=`. Safari bookmarks and "Add to Home Screen" save the address on screen, and an iPhone home-screen app has its own storage (not Safari's), so it opened the sign-in screen. Safari can also clear site storage after 7 days without use.
- Fix: `home()` now keeps `/?k=<key>` in the address. Icons/bookmarks made before the fix must be deleted and added again.
- Illustrated setup guide (drawings of iPhone screens), English + Vietnamese: source `marketing/guides/iphone-setup.html` (#en / #vi), PDFs `public/guides/iphone-setup-en.pdf` and `-vi.pdf` (live at /guides/…). Regenerate with headless Chrome `--print-to-pdf` (`--allow-file-access-from-files`).
- Later 2026-12-26: Japanese guide added (`#ja`, `public/guides/iphone-setup-ja.pdf`); each storyteller card on the admin page links the EN / VI / JA guide PDFs.

## 2026-12-27: Android setup guide
- `marketing/guides/android-setup.html` (#en / #vi / #ja, strings in one JS table) → `public/guides/android-setup-{en,vi,ja}.pdf`: Camera/Google Lens → Chrome (check `?k=`) → ⋮ → Add to Home screen / Install app → Install → open only from the icon. Page 2: Android shares storage between Chrome and the installed app, so the key is lost only if Chrome data is cleared, an Incognito tab was used, or the link opened inside Zalo/Facebook/Gmail; Samsung Internet steps (≡ → Add page to → Home screen).
- Admin storyteller cards now link both guides (iPhone + Android) in EN / VI / JA.

## 2026-12-30: sign-up QR codes, business cards, Vietnamese home-screen name
- Sign-up needs no admin work: the QR opens `/join.html?lang=<l>&s=card-<l>`, the person fills the form and gets a Mini-trial link at once (`trialAccount_`). The question language is now pre-ticked from `?lang=`.
- QR codes (verified with CoreImage): `public/qr/join-{vi,en,ja}.png`, SVG in `marketing/cards/`.
- Business cards 91 × 55 mm, front + back, `marketing/cards/card.html#<lang>` (or `#<lang>-sheet` = A4, 10 per page): `public/cards/card-{vi,en,ja}.pdf` (print shop) and `cards-{vi,en,ja}-A4.pdf` (home printing). No personal name on the card yet.
- Home-screen name follows the storyteller's language: vi "Hồi Ký", ja "DENKI", en "HistoryMemo" (`HOME_NAME` in app.js + join.html, `NAMES` in api/manifest.js; iPhone reads the apple-mobile-web-app-title meta, Android the manifest). Avoided "Chuyện Đời": without accents it reads "chuyển đổi" and App Store search for it returns converter apps; "hồi ký" had no memoir app.
- Join "ready" page: "Send the link to myself" (share sheet: Zalo, messages, email), the icon name, and links to the iPhone/Android guide PDFs.
- Checked on the mock server: Vietnamese QR → form (Vietnamese pre-ticked) → link → app opens in Vietnamese, address keeps ?k=, iPhone title "Hồi Ký", manifest short_name "Hồi Ký".

## 2026-12-30/31: "File Lưu" idea: research, preview, name checks (in progress)
- Idea: a Vietnamese-first memory app for low-income families, older people and people with memory problems. Life-story question on top; voice/video diary below, auto-transcribed into categorised notes you can ask about later ("sổ đỏ để đâu?"). QR sign-up (name, Nam/Nữ, birth year), share by Zalo/Messenger/email, support via the user's Zalo.
- Research (4 areas): `reports/File Lưu app market research.md`, notes in `research_notes/File Lưu app market research/`. Main points:
  - **Name:** FILELU is a registered US mark for cloud storage (reg. 7036482, class 42). "File Lưu" also reads as "save file" and is likely too descriptive to register. Recommendation: rename.
  - **Price:** $3.99 is too high in Vietnam. Free voice; 25,000₫/month or 249,000₫/year; 49,000₫ family plan; $2.99–3.99 abroad.
  - **Cost:** about $0.06/month per voice user, $32/month fixed.
  - **Law:** Vietnam's data law (PDPL 2026) means a cross-border transfer dossier within 60 days of launch. Don't market it as a medical or schizophrenia app.
  - **Users:** Zalo first; the adult child is the one who installs and pays.
- Built:
  - `marketing/fileluu/preview.html`: clickable Vietnamese preview. Forms of address come from gender + birth year (Ông/Bà, Chú/Cô, Anh/Chị, bạn). Recall search works without diacritics. Zalo support number is a placeholder (`ZALO`).
  - `marketing/fileluu/plan.html` + `plan.pdf`: one-page plan map of the user's 18 notes.
  - `marketing/fileluu/screens/*.png`: phone screenshots. 1–4 and 6 are good; 5-saved and 7-share need retaking.
- Name checks, 31 Dec:
  - .com free (RDAP 404): nholuu, sotaynho, nhatkyluu, fileluu. No .vn DNS for any of them (VNNIC not checked).
  - USPTO: FILELU confirmed LIVE/REGISTERED (serial 97323499, class 42, 2023-04-25); "fileluu" = no results. Further queries were rate-limited.
  - WIPO Brand DB: FILELU confirmed; "fileluu" = no results. Nhớ Lưu / Sổ Tay Nhớ / Nhật Ký Lưu are NOT yet checked (the search stopped working).
  - IP Vietnam (wipopublish.ipvietnam.gov.vn): returns 403 from outside Vietnam, so it must be checked by hand or by someone in Vietnam.
- Where we left off:
  1. Finish the WIPO/USPTO searches for the 3 new names.
  2. Retake screenshots 5 and 7.
  3. Turn the report into HTML + PDF with a "what the build looks like" appendix (screens + architecture on the HistoryMemo stack).
  4. The user picks the name.

## 2026-12-31: name checks done (TMview), report as HTML + PDF
- TMview (tmdn.org) includes Vietnam's register (IP-VIETNAM). The IP Vietnam site itself returns 403 from abroad, and WIPO/USPTO rate-limit headless searches.
  - **Nhớ Lưu:** "nholuu" = no rows; "nhớ lưu" = 5 unrelated longer marks. Clear so far.
  - **Sổ Tay Nhớ:** "sotaynho" = no rows; "so tay nho" = word fragments in BR/JP/PT only. Clear so far, but descriptive.
  - **Nhật Ký Lưu:** no rows. Clear so far, but descriptive.
  - **FILELU:** confirmed LIVE on USPTO (97323499 / reg. 7036482, class 42).
  - **Lưu Trữ** (user's new idea): luutru.com is taken (2010, for sale on Nameshift), and "lưu trữ" is the generic word for storage. Avoid.
  - Recommendation: **Nhớ Lưu** (nholuu.com free). A Vietnamese IP agent should run the full IP Vietnam search before filing.
- Report updated: "Update 31 December: name checks" section, plus an "Appendix: what the build looks like" (7 phone screens, reuse-vs-new architecture table, 4-week order of work).
- Report exported: `reports/File Lưu app market research.{md,html,pdf}` (10 pages).
- Screens retaken: `marketing/fileluu/screens/5-saved.png`, `7-share.png`. For preview screenshots, hide `.notes` rather than removing it, because `go()` writes to `#steps`.
- Helper tools now live outside the repo in `../.tools/` (cdp.mjs headless Chrome, md2html.mjs), because the scratchpad gets wiped.

## 2027-01-01: Nhớ Lưu deep check + storage, privacy and cost research
- Report: `reports/Nhớ Lưu name and storage costs.{md,html,pdf}` (6 pages); notes and `runway_model.py` in `research_notes/Nhớ Lưu name and storage costs/`.
- **Name:** usable.
  - No NHỚ LƯU / NHOLUU mark found in TMview (includes Vietnam, EU, Australia) or USPTO (typed search: nholuu and nholu* = none; "nho luu" = 48 single-word hits only).
  - No app with this name on the App Store (VN, US, JP, AU) or Google Play VN; no business found.
  - Domains: nholuu.com, nho-luu.com, .net, .org, .app, .dev, .io, .co are unregistered; .vn has no name servers (whois blocked).
  - Handles: @nholuu is free on X, TikTok and GitHub; taken by private individuals on Facebook, Instagram and YouTube, so use @nholuu.app there.
  - Meaning: no rude meaning found. Watch-outs: Lưu is a surname; without accents "nho" can read as nhọ (bad luck); English speakers may say "no loo"; "luu" = bone in Finnish and Estonian. Always show the accents.
  - Not checked: WIPO, J-PlatPat, KIPRIS, IP Vietnam phonetic search, VN business register. Use a Vietnamese IP agent.
- Preview renamed to Nhớ Lưu (`marketing/fileluu/preview.html`, screen 1 retaken).
- **"$300/month for a Shared Drive" is wrong.** Shared drives are included in every Business plan (Starter $7/30 GB, Standard $14/2 TB, Plus $22/5 TB per user). $300 is the optional 10 TB storage add-on. The current setup costs about $14–34/month.
- **Storage:** Drive is fine for the live files but must not be the only copy: a lapsed Workspace deletes shared drives within about 90 days, and regions are US/EU only. Add a separately billed archive (GCS Archive in Singapore or Backblaze B2) with checksums. Shared drive limit: 1M items.
- **Retention promise:** keep while the account is active, plus at least 10 years after it lapses, with a named memory keeper, free export and 180 days' notice before any shutdown. Deletion within 20 days of a request (Vietnam's data law).
- **Costs:** about $43/month at 100 users, $120 at 1k, $940 at 10k. Transcription (about $0.08 per user per month) costs more than storage. Break-even: about 12–16% of users paying 25,000₫, or about 3–4% paying $3.99. Make voice the default (video multiplies storage).
- Committed and pushed as 184950d. Untracked gp.html, ms.html and yt.html in `historymemo/` are page copies saved during the handle checks; not part of the project (delete or ignore).
