# File Lưu — Operating costs, per-user unit economics and pricing (Vietnam)

Research date: 2026-12-30. Exchange rate used: **1 USD ≈ 26,000 VND**. The last bank rate I could confirm was Vietcombank's on 30/12/2025: buy 26,051, sell 26,381 VND ([dnse.com.vn](https://www.dnse.com.vn/senses/tin-tuc/ty-gia-vietcombank-hom-nay-3012-dong-loat-lao-dong-usd-tiep-tuc-sut-nhe-35175818)). I found no reliable figure for December 2026. One headline dated 30/12 says the free-market USD rate is "below 27,000" ([ebc.com](https://www.ebc.com/vi/forex/280791.html)), but I could not confirm the year.

## 1. Speech-to-text (STT) for Vietnamese: price per minute and quality

### Takeaway
OpenAI's **gpt-4o-mini-transcribe at $0.003/min** (≈78 VND/min) is the cheapest good option. OpenAI's new **gpt-transcribe costs $0.0045/min**, and gpt-4o-transcribe and Whisper cost $0.006/min. Google Chirp/V2 costs $0.016/min at standard speed and $0.003/min in dynamic batch. FPT.AI sells prepaid packages at about 540–700 VND/min, which is 7–9× more than OpenAI mini. STT is the largest variable cost per user, but even so it is only cents a month. I found no published test of how any of these engines handles elderly speakers or northern/central/southern accents. The team must test on its own recordings.

### Cited Findings
- OpenAI transcription prices (developers.openai.com, seen 2026-12-30), per minute:
  - gpt-transcribe $0.0045
  - gpt-4o-mini-transcribe $0.003 (token-based: $3/1M audio-in tokens, $5/1M text-out tokens)
  - gpt-4o-transcribe $0.006
  - gpt-4o-transcribe-diarize $0.006
  - whisper-1 $0.006
  - gpt-live-transcribe and gpt-realtime-whisper (realtime) $0.017
  — [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- Google Cloud Speech-to-Text V2: Chirp is billed as a Standard model.
  - Standard: $0.016/min for 0–500k min/month, falling to $0.004/min above 2M min.
  - **Dynamic batch** (slower): $0.003/min.
  - Billed per second. Each audio channel is billed separately.
  - The page lists no V2 free tier. V1 includes 60 free min/month.
  — [Google Cloud STT pricing](https://cloud.google.com/speech-to-text/pricing)
- FPT.AI's official pricing page gives no prices, only a hotline (1900 638 399) and support@fpt.ai ([docs.fpt.ai](https://docs.fpt.ai/docs/en/speech/documentation/stt-pricing)). The fpt.ai/stt page shows a free 0–60 min/month tier and an unexplained "400 USD/month" tier ([fpt.ai/stt](https://fpt.ai/stt)).
- A third-party article dated 7 Oct 2026 lists FPT.AI packages. The date the prices were captured is unknown.
  - 2,000 min = 1,400,000₫ (700₫/min ≈ $0.027)
  - 5,000 min = 3,100,000₫ (620₫/min)
  - 10,000 min = 5,400,000₫ (540₫/min)
  — [quasa.io](https://quasa.io/vi/media/fptai-hay-google-speech-to-text-tieng-viet-can-do-bang-wer)
- Accuracy, FPT.AI vs Google (an April 2021 study, so it does not measure today's products):
  - Noisy news audio: FPT WER 39.25%, Google 23.08%.
  - Noisy phone interview: FPT 40.33%, Google 66.57%.
  - The ranking reversed between the two samples, so the article recommends testing on your own audio. — [quasa.io](https://quasa.io/vi/media/fptai-hay-google-speech-to-text-tieng-viet-can-do-bang-wer)
- Whisper-family results on Vietnamese:
  - Whisper-large-v3 zero-shot scores CER 3.9% on FLEURS. A Whisper fine-tune scores WER 7.26%. — [BuzzASR model card](https://huggingface.co/BuzzASR/vietnamese)
  - VinAI's PhoWhisper was trained on accent-diverse Vietnamese and reports about 4.7% and 13.8% WER on two benchmarks. — [PhoWhisper, arXiv 2406.02555](https://arxiv.org/pdf/2406.02555)
- ElevenLabs claims 3.5% WER on FLEURS for its Scribe model and lists Whisper Large v3 at 10.7%. This is a vendor claim and unverified. — [ElevenLabs](https://elevenlabs.io/hi/speech-to-text/vietnamese)
- FLEURS has only about 12 hours of read Vietnamese speech. Models trained on read or formal speech often do worse on casual conversation. — [VietSuperSpeech, arXiv 2603.01894](https://arxiv.org/html/2603.01894v1)
- Viettel AI markets fast, accurate Vietnamese STT but publishes no prices ([viettelai.vn](https://viettelai.vn/en/speech-to-text)). Vbee documents Batch, Realtime and Streaming STT APIs, also without public prices ([Vbee API docs](https://api-docs.vbee.vn/vbee-api/speech-to-text)).

### Inferences
- A 2-minute diary costs **$0.006 (≈156₫)** to transcribe with gpt-4o-mini-transcribe and $0.012 with gpt-4o-transcribe. The same diary costs about 1,100–1,400₫ with FPT.AI.
- Google's dynamic batch matches OpenAI mini on price ($0.003/min) and is acceptable because diaries do not need real-time transcription. It is a reasonable second vendor to A/B test.
- Suggested plan: default to gpt-4o-mini-transcribe. Re-run a recording through gpt-4o-transcribe or gpt-transcribe if the user taps "sửa" (correct) or if the transcript looks unreliable. Build a 30–50-clip test set of elderly northern, central and southern speakers and score each vendor on it before launch.

### Gaps
- I found no published Vietnamese WER for gpt-4o-transcribe, gpt-transcribe or Chirp, and no data on elderly or regional-accent speakers.
- Azure, Viettel AI, Vbee and Zalo AI per-minute prices were not found; they need direct quotes. Azure STT pricing exists at azure.microsoft.com/pricing/details/speech, but I did not fetch it.

## 2. LLM categorisation/summary and embeddings cost per diary

### Takeaway
At current Claude Haiku 5.5 prices, categorising and summarising one 2-minute diary costs about **$0.0004 (≈10₫)**. Embedding it costs about $0.00002. The LLM step is negligible next to STT.

### Cited Findings
- Claude Haiku 5.5, for prompts up to 100k tokens:
  - Standard: **$0.10/MTok input, $0.50/MTok output**; cache hits $0.01/MTok.
  - Batch API: $0.05 input / $0.25 output (50% off).
  - Prompts over 100k tokens cost $0.50 input / $2.50 output.
  - Haiku 4.5 costs $1 input / $5 output.
  - Sonnet 5.6 costs $2 input / $10 output.
  - Claude 4.7 and later models use a tokenizer that produces about 30% more tokens for the same text.
  — [Claude pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)
- OpenAI embeddings: text-embedding-3-small $0.02/1M tokens; text-embedding-3-large $0.13/1M. The cheapest OpenAI text model, gpt-6-luna, costs $0.10 input / $0.50 output. — [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- The Claude API has no free tier. The minimum credit purchase is $5. — [Claude pricing docs](https://platform.claude.com/docs/en/about-claude/pricing)

### Inferences
- Assumed token counts for one diary. A diary is about 350 Vietnamese words, roughly 700–1,000 tokens; Vietnamese is token-heavy, and I did not measure this.
  - Input: about 2,500 tokens (system prompt and category list about 1,500, plus the transcript).
  - Output: about 300 tokens (title, category, summary, tags, people, places, "where I stored X" facts).
  - Cost: 2,500 × $0.10/1M + 300 × $0.50/1M ≈ **$0.0004 per diary**.
  - With prompt caching of the system prompt plus the Batch API, the cost falls to about $0.0002.
- A recall query ("Sổ đỏ để đâu?", "Where is the red book?") that sends about 5k tokens of retrieved notes and returns 300 tokens costs about $0.00065.
- Embedding one diary with text-embedding-3-small costs about $0.00002.
- On Apps Script, similarity search can be a cosine scan over stored vectors in a Sheet or JSON file, which is fine up to a few thousand notes per user. No vector database is needed at first.

### Gaps
- I did not measure Vietnamese token counts on Haiku 5.5's tokenizer. Run Claude's token counting API on real transcripts to confirm.
- I did not check whether Anthropic or Voyage embeddings are cheaper or better for Vietnamese.

## 3. Storage: bytes per minute, cost per GB-month, growth per user

### Takeaway
Voice is tiny: about 0.2–0.25 MB per minute, about 50 MB per user per year at 3 diaries a week. Video is 50–300× larger. Storage only becomes a real cost if video is allowed without limits. **Cloudflare R2** suits a playback-heavy app because it has **no egress fees**. Google Cloud Storage charges $0.12/GB to serve files to Asia.

### Cited Findings
- **Cloudflare R2:**
  - Standard storage: $0.0185/GB-month. This rises from $0.015 for new pay-as-you-go accounts from 1 Jan 2027; existing accounts keep $0.015 until 15 Mar 2027.
  - Infrequent Access: $0.01/GB-month plus $0.01/GB retrieval.
  - Operations: Class A $4.50/M, Class B $0.36/M.
  - **Egress is free.**
  - Free tier: 10 GB-month, 1M Class A and 10M Class B operations per month.
  — [Cloudflare R2 pricing](https://developers.cloudflare.com/r2/pricing/)
- **Google Cloud Storage** (us-central1 table; the page does not list a Singapore rate separately):
  - Per GiB-month: Standard ≈ $0.020, Nearline ≈ $0.010, Coldline ≈ $0.004, Archive ≈ $0.0012.
  - Retrieval: Nearline $0.01/GB, Coldline $0.02/GB, Archive $0.05/GB.
  - Minimum storage durations: Nearline 30 days, Coldline 90 days, Archive 365 days.
  - **Internet egress to Asia: $0.12/GiB** for the first 10 TiB.
  - Always Free tier: 5 GB-months (US regions only).
  — [GCS pricing](https://cloud.google.com/storage/pricing)
- Apple raised iCloud prices in Vietnam by up to 32%; the top plan is now about $69/month. This is a reference point for how Vietnamese users price storage. — [Tuoi Tre News](https://news.tuoitre.vn/apple-raises-icloud-prices-in-vietnam-by-up-to-32-highest-plan-nears-69-per-month-103260719123209661.htm)

### Inferences (bitrate arithmetic, my own)
- Size per minute:
  - Voice, Opus 24–32 kbps (browser MediaRecorder webm/opus): 0.18–0.24 MB/min. AAC from iOS Safari is often 64 kbps or more, about 0.5 MB/min; converting on upload saves about 50%.
  - Video, 720p at 1.5–2.5 Mbps: 11–19 MB/min.
  - Video, native phone 1080p at 8–17 Mbps: 60–130 MB/min. **Compress on the device or server to 720p at about 1.5 Mbps.**
- Growth per user at 3 diaries a week × 2 min (about 26 min/month, 312 min/year):
  - All voice: about 75 MB/year. Storage cost on R2 is about $0.0014/month at the end of year 1, which is effectively free.
  - All video at 720p/2 Mbps: about 4.7 GB/year, costing about $0.09/month on R2 after a year and growing each year (about $0.26/month after 3 years).
  - All video at native 1080p: about 25–40 GB/year, $0.45–0.75/month after a year. This is why native 1080p cannot be offered for 25,000₫.
- Google Drive (Shared Drive under Workspace) bills storage as pooled per-seat quota, not per GB. It is fine for a pilot. At scale, move media to R2 or GCS and keep Drive only for user-visible exports.

### Gaps
- I did not fetch current Google One or Workspace prices in VND. Search snippets were contradictory (Tinhte threads quote 75K/year vs 450K/year for 100 GB). Check one.google.com/about/plans?gl=vn.
- I did not fetch Backblaze B2 prices. B2 is commonly about $6/TB-month with free egress via the Cloudflare Bandwidth Alliance; verify before relying on it.

## 4. Hosting: Vercel, Apps Script, when to move, push notifications

### Takeaway
The PWA front end costs almost nothing on Vercel. The bottleneck is Apps Script: one shared consumer account allows 20k URL fetches a day, and each STT or LLM call is a URL fetch. Move to a small serverless backend once the app has a few hundred daily active users or charges money.

### Cited Findings
- Vercel plans:
  - Hobby (free): 100 GB Fast Data Transfer, 1M function invocations, 4 h Active CPU per month. Usage is capped and extra usage cannot be bought.
  - Pro: $20/month per developer seat with $20 of included usage. Extra function invocations cost $0.60/M.
  - The pricing page does not say whether commercial use is allowed on Hobby.
  — [Vercel pricing](https://vercel.com/pricing)
- Apps Script quotas, consumer account vs Workspace:
  - 6 min runtime per execution (both).
  - Triggers: 90 min/day vs 6 h/day.
  - **URL Fetch calls: 20,000/day vs 100,000/day.**
  - 30 simultaneous executions per user.
  — [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas)

### Inferences
- Each diary makes about 3 URL fetches (STT, LLM, embedding). A consumer account therefore handles about 6,000 diaries a day, and Workspace about 30,000. That is enough for the pilot and for a few thousand users.
- The 6-minute runtime cap and the 30-simultaneous-executions limit are the practical risks: long videos, upload bursts after a Zalo share. Large video uploads should go directly to R2 or GCS via signed URLs, not through Apps Script.
- Vercel's terms are widely read as limiting Hobby to non-commercial use (unverified here). Budget **$20/month for Vercel Pro** once the app charges users.
- Web Push through the browser and FCM is free. Zalo ZNS (template notifications) is paid per message; I did not find a price.

### Gaps
- The Vercel Hobby commercial-use clause was not confirmed.
- I found no ZNS price per message, and I did not check Cloud Run or Cloudflare Workers backend costs.

## 5. Per-user monthly cost table and free-tier length

### Takeaway
A voice-only user costs about **$0.05–0.10/month (≈1,300–2,600₫)**. A typical mixed user costs about $0.10–0.20, and a heavy video user $0.25–0.80 and rising each year. **Free-forever for voice with a monthly minute cap is affordable.** Video should be paid-only or tightly capped.

### Cost model (my calculation from the prices in sections 1–3; STT = gpt-4o-mini-transcribe, LLM = Haiku 5.5, storage = R2)

| Profile | Usage/month | STT | LLM + embeddings + recall | Storage (month 12) | **Total/month** | VND |
|---|---|---|---|---|---|---|
| Light (voice) | 8 × 2-min voice = 16 min, 10 recall questions | $0.048 | ~$0.01 | ~$0.001 | **≈ $0.06** | ≈ 1,600₫ |
| Typical | 13 voice × 2 min + 2 short 1-min 720p videos = 28 min, 30 recall questions | $0.084 (gpt-4o-transcribe: $0.17) | ~$0.03 | ~$0.01 (≈0.45 GB) | **≈ $0.12–0.21** | ≈ 3,000–5,500₫ |
| Heavy video | 20 × 2-min 720p/2 Mbps videos = 40 min (600 MB/mo), 50 recall questions | $0.12 | ~$0.05 | ~$0.13 (7.2 GB) | **≈ $0.30** in year 1, rising about $0.13/month each year | ≈ 7,800₫+ |
| Heavy video, uncompressed 1080p | same, about 3 GB/month | $0.12 | ~$0.05 | ~$0.67 (36 GB) | **≈ $0.85+** | ≈ 22,000₫+ |

Fixed monthly overhead:
- Vercel Pro: $20.
- Apple Developer Program: about $8.25/month if $99/year (amount not confirmed this session).
- Zalo OA Tiêu chuẩn: 1,000,000₫/year ≈ $3.20/month ([quasa.io](https://quasa.io/vi/media/chon-goi-zalo-oa-the-nao-khi-api-chi-mo-tu-tang-truong); [misaeshop.vn](https://www.misaeshop.vn/38111/cach-dang-ky-zalo-oa/)).
- Domain: about $1.
- **Total ≈ $32/month (≈ 830,000₫)** before any users.

### Inferences
- **Free tier recommendation:**
  - Voice is free forever with **30 minutes of transcription a month** (about 15 two-minute diaries) and unlimited recall over existing notes. Worst-case cost is about $0.10/user/month. 1,000 free users cost about $100/month.
  - Paid users get the first **12 stories free with video**, then video becomes paid.
  - A "30-day trial" model fits this audience badly. Older, word-of-mouth users lose trust when something they relied on gets locked.
- Do not delete a free user's existing memories when they hit a cap. Stop new transcription only. Storing voice costs almost nothing.
- Cost risks to cap: uncompressed video, very long recordings (cap one recording at 10 minutes), and repeated re-transcription.

### Gaps
- I did not model operational labour or support time, or the cost of human transcription corrections.

## 6. Pricing in Vietnam: incomes, comparable subscriptions, store tiers, payments

### Takeaway
$3.99 (≈104,000₫) is too high for the core audience. It is about 1.2% of an average worker's monthly income, 1.6% of an average pension and about 4–5% of the monthly social allowance. It is also higher than YouTube Premium Lite (49,000₫). Recommended pricing:
- **Free** voice tier.
- **25,000₫/month**, the lowest App Store tier, or **249,000₫/year**.
- **49,000₫/month family plan**.
- **$2.99–3.99** in the US and Japan via regional pricing.

### Cited Findings
- **Incomes (GSO/NSO 2025):**
  - Average worker income was about 8.4M₫/month, up 8.9% year on year. — [NSO](https://www.nso.gov.vn/?p=59969)
  - Urban workers earned about 10.1M₫ and rural workers about 7.3M₫; men 9.5M₫, women 7.2M₫. — [Đại Đoàn Kết](https://daidoanket.vn/nam-2025-lao-dong-co-viec-lam-tang-gan-580-nghin-nguoi.html)
  - In Q4/2025 the average was 8.7M₫. — [VnEconomy](https://vneconomy.vn/thu-nhap-cua-nguoi-lao-dong-tang-manh-vao-thoi-diem-cuoi-nam.htm)
  - Per-capita income from the 2025 Household Living Standards Survey was about 5.9M₫/month. This is a different indicator from worker income. — [LSVN](https://lsvn.vn/thu-nhap-binh-quan-cua-nguoi-lao-dong-nam-2025-dat-8-4-trieu-dong-thang-a167972.html)
- **Pensions (2026):**
  - Average pension from the social insurance fund is 6.7M₫/month; from the state budget, 5.7M₫/month.
  - Monthly social allowances average 2.2–2.5M₫.
  - Pensions rose 8% from 1 July 2026, and the base wage became 2.53M₫.
  - The Ministry of Home Affairs puts 2026 average worker income at 9.1M₫/month.
  - About 3.5M people receive pensions or benefits.
  — [Tuổi Trẻ](https://tuoitre.vn/hon-55-trieu-nguoi-duoc-tang-luong-huu-tro-cap-luong-co-so-chi-tiet-ra-sao-100261222110153225.htm); [An ninh Thủ đô](https://anninhthudo.vn/hon-35-trieu-nguoi-huong-luong-huu-muc-trung-binh-746-trieu-dongthang-post681152.antd) (gives a 7.46M₫ average, undated)
- **Comparable subscriptions:**
  - YouTube Premium Lite launched in Vietnam on 11 Aug 2026 at **49,000₫/month on the web and 65,000₫ in the app**. — [FPT Shop](https://fptshop.com.vn/tin-tuc/tin-moi/youtube-premium-tang-gia-212209)
  - Individual YouTube Premium is about 79,000₫/month, from a possibly stale blog post. — [Hoàng Hà Mobile](https://hoanghamobile.com/tin-tuc/?p=327073)
  - Productivity and utility subscriptions in Vietnam cluster around 49,000–99,000₫/month. One vendor blog suggests a Vietnam range of 49,000–79,000₫ and annual plans at 8–10× the monthly price (e.g., 399,000₫/year); it cites a PPP factor of about 9,500₫/USD. — [appsops.store](https://appsops.store/blog/ios-pricing-emerging-markets-southeast-asia-2026)
- **App Store price tiers (Vietnam):** local press lists the lowest tiers as **25,000₫, 49,000₫ and 79,000₫**. The source is undated. — [Hoàng Hà Mobile](https://hoanghamobile.com/tin-tuc/apple-chuan-bi-tang-gia-toan-bo-ung-dung-tai-viet-nam/); [vnbusiness](https://vnbusiness.vn/apple-tang-gia-ung-dung-tai-viet-nam-malaysia-nhat-ban.html)
- **Subscription price increases on Apple:** in Vietnam, increases above **130,000₫** need subscriber consent (threshold per Apple's table). — [App Store Connect Help](https://developer-rno.apple.com/help/app-store-connect/reference/auto-renewable-subscription-price-increase-thresholds)
- **Local wallets:** MoMo and VNPay merchant rates are quote-only. ZaloPay's schedule says rates are set "by agreement" case by case. The source says it checked on 20 Dec 2026. — [startupik](https://startupik.com/payment-gateways-for-startups-in-vietnam/); [digitalinasia comparison](https://digitalinasia.com/?p=11321)

### Inferences
- Affordability as a share of an average pension (6.7M₫):
  - 25,000₫ = 0.37%
  - 49,000₫ = 0.73%
  - 104,000₫ ($3.99) = 1.55%
- The real buyer is often the **adult child** paying for a parent. That supports a family plan around 49,000₫ (one payer, 2–4 elderly profiles) and gifting ("Tặng bố mẹ 1 năm", "Give Mum and Dad a year" — 249,000–299,000₫/year).
- Net revenue at 25,000₫/month through the app stores:
  - With 15% commission, about 21,250₫ ($0.82) remains. The 15% rate for small developers and for subscriptions after year 1 is a widely known policy, not verified here.
  - With 30% commission, about 17,500₫ ($0.67) remains.
  - Either way it is 5–13× the cost of a typical user. One paying user covers about 8–13 free voice users.
- Break-even on fixed costs (≈$32/month) is about **40–50 paid users** at 25,000₫.
- Price increase path by income level:
  - **Vietnam**: 25k → 39k/49k once video and family features are added. Stay under Apple's 130,000₫ consent threshold.
  - **Overseas Vietnamese (US, Japan, Australia)**: $2.99–3.99/month, or ¥400–500 in Japan, via the stores' regional pricing. The diaspora is a natural higher-paying segment buying for parents back home.
  - Annual plans at about 10× monthly.
- Selling via the web (VietQR or bank transfer, MoMo) avoids the 15–30% store commission. It is the better path for a PWA, but iOS in-app purchase rules apply inside a native iOS app.

### Gaps
- I did not verify Google Play's minimum VND price, Spotify, FPT Play or Google One VND prices, mobile data package prices, carrier billing availability, or exact MoMo/VNPay fees. Typical wallet fees are often cited around 1–3%, unverified.
- The App Store VND tier list is undated. Confirm in App Store Connect's price picker.

## 7. One-off and marketing costs

### Takeaway
Launch costs are small: under $200 in year 1 for store accounts plus a Zalo OA. Paid acquisition in Vietnam is cheap per impression (Meta CPM $1.00–2.60). Word of mouth through Zalo and Messenger shares should still be the main channel.

### Cited Findings
- Meta ads CPM in Vietnam is **$1.00–2.60**, up about 10% year on year. Comparable figures: Indonesia $1.00–2.80, Thailand $1.20–3.20, Singapore $6.80–11.40. The page gives no Vietnam CPC and does not say when the data was collected (published Sept 2026). — [Stackmatix](https://stackmatix.com/blog/facebook-ads-cpm-by-country-2026)
- Zalo OA plans:
  - Four tiers (Cơ bản, Tiêu chuẩn, Tăng trưởng, Toàn diện) since 1 Jun 2026.
  - **Tiêu chuẩn costs 1,000,000₫/year including VAT.**
  - The OA API is available only from the Tăng trưởng tier upward; its price was not found.
  - Switching plans charges the full price of the new plan.
  — [quasa.io](https://quasa.io/vi/media/chon-goi-zalo-oa-the-nao-khi-api-chi-mo-tu-tang-truong)
  - An older Sforum article quotes a "PRO" plan at about 165,000₫/month; it may be outdated. — [Sforum](https://cellphones.com.vn/sforum/zalo-thu-phi-nguoi-dung)

### Inferences
- Year-1 one-off and annual costs:
  - Apple Developer $99/year, Google Play $25 once, and a D-U-N-S number (free) — widely known figures, not re-verified this session.
  - Zalo OA Tiêu chuẩn ≈ $38/year.
  - Domain fileluu.com: about $12/year (.com); fileluu.vn costs more (VNNIC fees), not verified.
- At a $2 CPM and an assumed 1% click-through rate, a click costs about $0.20. With an assumed 10–20% install rate among older users, an install costs about $1–2. Organic Zalo-group sharing via QR cards is likely cheaper. Treat these figures as planning assumptions only.
- Printing QR business cards and flyers in Vietnam: no source was found. Local print shops commonly quote a few hundred thousand dong per box of cards (unverified).

### Gaps
- I did not find Vietnam CPC or CPI, Zalo Ads CPM, Zalo Mini App fees, ZNS per-message price, or print prices.
- Apple, Google and D-U-N-S fees were not re-fetched.
