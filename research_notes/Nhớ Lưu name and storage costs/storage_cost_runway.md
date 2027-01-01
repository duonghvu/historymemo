# Storage, running costs, runway and cheaper options (memory / life-story app)

Prices were checked on 2027-01-01 (today) unless a note says otherwise. All figures are USD; VND is converted at 26,000 ₫ per USD. The model was computed with a script (assumptions in Q3). Any number marked "computed" is arithmetic on the cited prices, not a quoted figure.

## Q1. Is "Google Shared Drive for an organisation = $300/month" true? What does Workspace really cost?

### Takeaway
The belief is false. A Shared Drive is not a separate paid product. It comes with every Business edition, including Starter, which got shared drives in September 2024, and it draws on the organisation's pooled storage. **$300/month is the price of Google's "Additional Storage" add-on, which adds 10 TB and must be bought on an annual commitment.** The current setup, with 1–2 seats on Starter or Standard, costs about **$7–28/month** (or $3.50–8.40/seat at the new-customer intro price). It needs no add-on until the pool (30 GB/seat on Starter, 2 TB/seat on Standard) is full.

### Cited Findings
- Workspace pricing page, seen 2027-01-01: **Starter $7.00/user/mo** (intro $3.50 for the first 20 users), **30 GB pooled per user**. **Standard $14.00** (intro $8.40), **2 TB pooled per user**. **Plus $22**, **5 TB pooled per user**. **Enterprise**: contact sales, 5 TB per user "with the ability to request more". The intro prices run from Jan 14 2027 to Jan 14 2028 and are for new customers only. Business plans are capped at 300 users. The page shows a toggle "Save 16% with 1 year commitment", but the extracted text gave the same numbers for flexible and annual. — [Google Workspace pricing](https://workspace.google.com/pricing)
- **Additional Storage add-on: $300 USD/month per subscription, adds 10 TB to pooled storage, annual/fixed-term plan only (billed monthly)**. Available to any Business or Enterprise edition, Essentials and Nonprofits. Only admins can buy it; it cannot be bought for one account. — [Buy more Google Workspace storage](https://support.google.com/a/answer/12284220?hl=en)
- Secureframe (third party): for a 35-user example, a 10 TB pack at $300 cost more than upgrading everyone to Plus. — [Secureframe](https://secureframe.com/blog/google-workspace-storage-limits-and-upgrades)
- **Shared drives in Business Starter:** announced May 2023 together with pooled storage, and rolled out from mid-September 2024 (TechRadar: Sept 23 2024). Users can create shared drives by default. Starter admins cannot set default shared-drive settings. — [Workspace Updates 2024-08](https://workspaceupdates.googleblog.com/2024/08/shared-drive-access-business-starter.html); [Workspace Updates 2023-05](https://workspaceupdates.googleblog.com/2023/05/pooled-storage-shared-drives-for-google-workspace-business-starter.html); [TechRadar](https://techradar.com/pro/shared-drives-are-finally-coming-for-google-workspace-business-users); [9to5Google](https://9to5google.com/2024/08/26/google-workspace-business-starter-shared-drives/)
- Starter storage is "30 GB times the number of End Users, including Archived Users". It is pooled across Drive, Gmail and Photos. Each user can upload or copy up to 750 GB per 24 hours. — [Storage and upload limits for Google Workspace](https://support.google.com/a/answer/172541)
- **Shared drive hard limits:** 1 million items per shared drive (files, folders, shortcuts, trash), 100 folder levels, 600 members, 750 GB per user per day for uploads, files up to 5 TB. — [Shared drive limits](https://support.google.com/a/answer/7338880)

### Inferences
- What $300/month buys on each option (computed): Workspace add-on **10 TB**; GCS Standard ~15 TB; R2 Standard (new 2027 price) ~16 TB; Wasabi ~37 TB; Backblaze B2 ~43 TB; GCS Archive ~250 TB; S3 Glacier Deep Archive ~300 TB.
- **Inside Workspace, extra seats are a cheaper way to get storage than the add-on.** A Standard seat costs $14 for 2 TB (= $7/TB). A Plus seat costs $22 for 5 TB (= $4.40/TB). The add-on costs $30/TB. Example: 2 Plus seats ($44) give 10 TB, while 1 Standard seat plus a 10 TB pack ($314) gives 12 TB. **Caveat:** buying seats for people who do not exist, only to get storage, may break Workspace licence terms (see Gaps).
- At 1 million items per shared drive, the app cannot keep "one folder per user" in a single shared drive forever. With about 30 recordings/month for each user (each recording plus its transcript/note files counts as an item), one drive fills at roughly 2,000–3,000 users × 12 months. Plan to shard across several shared drives, e.g. one per 1,000 users.
- If the Workspace subscription lapses or the account is suspended, every user's recordings go with it. Keeping the master copies in only one SaaS account is a single point of failure for a "keep forever" promise.

### Gaps
- I could not confirm the exact flexible vs annual prices. The page text showed identical numbers. Through 2025 Google listed Starter at $7 annual / $8.40 flexible and Standard at $14 / $16.80, but I could not re-verify that for 2027.
- I did not find Google text that says whether buying placeholder seats just for pooled storage is allowed. Check the Workspace Terms of Service / Acceptable Use Policy before relying on it.
- The edition the company actually holds (Starter or Standard) is unknown. Check Admin console → Billing.

## Q2. Pooled storage maths: how many users fit in 30 GB / 2 TB / 5 TB / 10 TB?

### Takeaway
Voice is almost free to store. Video is what fills the pool: one heavy video user equals about 63 voice users. 2 TB holds about 26,700 voice user-years but only about 425 heavy-video user-years. With an 85/15 voice/video mix the average user adds about 0.77 GB/year, so 2 TB lasts about 2,600 user-years.

### Cited Findings
- Pool sizes per seat: 30 GB (Starter), 2 TB (Standard), 5 TB (Plus); add-on 10 TB. — [Workspace pricing](https://workspace.google.com/pricing); [Buy more storage](https://support.google.com/a/answer/12284220?hl=en)

### Inferences (computed; voice 75 MB/yr, heavy video 4.7 GB/yr, mix 0.85×0.075 + 0.15×4.7 = **0.769 GB/user/yr**)
| Pool | Voice-only user-years | Heavy-video user-years | 85/15 mix user-years |
|---|---|---|---|
| 30 GB (1 Starter seat) | 400 | 6 | 39 |
| 60 GB (2 Starter seats) | 800 | 12 | 78 |
| 2 TB (1 Standard seat) | 26,667 | 425 | 2,600 |
| 5 TB (1 Plus seat) | 66,667 | 1,064 | 6,500 |
| 10 TB (add-on) | 133,333 | 2,128 | 13,000 |
- "User-years" add up. Example: 1,000 mixed users fill 2 TB in about 2.6 years. 10,000 mixed users fill 2 TB in about 3 months.
- **On Starter, the current pool of 30–60 GB fills after only 6–12 heavy video users have recorded for a year.** Moving to Standard, or sending video to object storage, is the first thing to do if video is enabled.

### Gaps
- The 4.7 GB/yr heavy-video figure and the 15% video share are the coordinator's assumptions, not measured usage.

## Q3. Alternatives: price per TB-month, egress, minimums

### Takeaway
For hot storage that families download often, **Cloudflare R2** (free egress) or **Backblaze B2** (free egress up to 3× stored) is the best value. For cold "keep forever" copies, **GCS Archive ($1.20/TB) or S3 Glacier Deep Archive ($0.99/TB)** cost about 25–30× less than the Workspace add-on. Vietnamese clouds (VNG) cost more per TB than R2/B2.

### Cited Findings
| Provider / class | $/TB-month | Egress | Minimums / notes | Source |
|---|---|---|---|---|
| Workspace add-on | 30.00 | n/a (Drive) | 10 TB blocks, annual commitment | [Google](https://support.google.com/a/answer/12284220?hl=en) |
| GCS Standard (US single region) | ~20 (=$0.02/GiB) | $0.12/GiB first 10 TiB | 5 GB free in us-* regions | [GCS pricing](https://cloud.google.com/storage/pricing) |
| GCS Nearline | ~10 | same + $0.01/GiB retrieval | 30-day minimum | same |
| GCS Coldline | ~4 | + $0.02/GiB retrieval | 90-day minimum | same |
| GCS Archive | ~1.2 | + $0.05/GiB retrieval | 365-day minimum | same |
| Cloudflare R2 Standard | **18.50** (was 15.00) | **free** | new accounts on/after **2027-01-01** pay $0.0185; existing pay-as-you-go accounts keep $0.015 until **2027-03-15**; free tier 10 GB, 1M Class A, 10M Class B ops; Class A $4.50/M, Class B $0.36/M | [R2 pricing](https://developers.cloudflare.com/r2/pricing/) |
| Cloudflare R2 Infrequent Access | 10.00 | free (+$0.01/GB retrieval) | 30-day minimum; Class A $9/M, Class B $0.90/M; no free tier | same |
| Backblaze B2 | **6.95** | free up to 3× average stored, then $0.01/GB | first 10 GB free; no minimum duration or size; Class A/B/C calls free | [Backblaze](https://www.backblaze.com/cloud-storage/pricing) |
| Wasabi | **7.99** (not ~7) | no egress or API fees | 1 TB minimum charge; 90-day minimum duration | [Wasabi](https://wasabi.com/pricing) |
| AWS S3 Glacier Deep Archive | **0.99** | AWS egress (first 100 GB/mo free across AWS) | 180-day minimum; restore takes 12–48 h | [AWS Glacier](https://aws.amazon.com/glacier/); [S3 pricing](https://aws.amazon.com/s3/pricing/) |
| AWS S3 Glacier Instant Retrieval | (not verified) | | 90-day minimum, 128 KB minimum object size | [S3 storage classes](https://aws.amazon.com/s3/storage-classes/) |
| Hetzner Object Storage | €6.49 base incl. 1 TB storage + 1 TB egress; extra €0.0087/TB-hour (≈ €6.35/TB-mo, computed) | ingress, internal traffic and API calls free | EU only (FSN1, HEL1, NBG1); objects under 64 KB billed as 64 KB | [Hetzner](https://www.hetzner.com/storage/object-storage/) |
| Hetzner Storage Box BX11 | €3.20/mo for 1 TB (excl. VAT) | unmetered traffic | SFTP/SMB, not S3; good only as a backup target | [Hetzner BX11](https://www.hetzner.com/storage/storage-box/bx11/?country=us) |
| VNG Cloud vStorage Gold | 1,000 ₫/GB package (≈ $38.5/TB); 1,400 ₫ pay-as-you-go | domestic 280 ₫/GB, international 330–580 ₫/GB; free download 10× stored | 30 GB package minimum | [VNG/GreenNode docs](https://docs.greennode.ai/vstorage/object-storage/cach-tinh-phi) |
| VNG Instant Archive | 530 ₫/GB package (≈ $20.4/TB); 742 ₫ pay-as-you-go | free download 2× stored | | same |
| Cloudfly (VN) | "from 230 ₫/GB" (≈ $8.8/TB) | n/a | quoted on a GreenNode (VNG) blog; check the provider's own page | [GreenNode blog](https://greennode.ai/blog/object-storage-viet-nam-gia-do-tre) |
| Google One (consumer) | 2 TB "AI Plus" $9.99/mo; 5 TB "AI Pro" $19.99/mo (≈ $4/TB) | n/a | per-person consumer accounts | [Google One plans](https://one.google.com/about/plans?hl=en_ie); [Android Central](https://www.androidcentral.com/apps-software/google-ai-pro-just-got-a-massive-storage-upgrade-for-free) |

- The Google One Additional Terms (last modified Oct 1 2026) do **not** state a personal-only or non-commercial restriction. Their only "consumer" wording concerns the seller entity. — [Google One ToS](https://one.google.com/terms-of-service?hl=en-US)
- Viettel V-Object pricing is "not clearly published" according to a competitor-written (VNG/GreenNode) comparison. — [GreenNode blog](https://greennode.ai/blog/object-storage-viet-nam-gia-do-tre)

### Inferences
- **Google One is not a sound backend** even though its terms do not ban business use. It is a per-person consumer account, tied to one person's Google login, with no admin console, data-processing agreement or org ownership, and it cannot be expanded past 5 TB in one account. If that person's account is locked, all user recordings are locked with it. Do not store customers' data there.
- R2's 23% price rise shows that "cheap" prices can go up. A keep-forever promise should be priced with a safety margin, and the app should be able to move between S3-compatible providers.
- Vietnamese clouds are worth using only if data residency in Vietnam becomes a legal requirement (e.g. under Vietnam's personal data protection rules for local users). On price alone, VNG Gold costs about 2× R2 and about 5.5× B2.

### Gaps
- I did not verify the S3 Standard and Glacier Instant Retrieval US prices for 2027 (the page's table did not extract). Historically they were about $0.023 and $0.004/GB-mo.
- GCS Singapore (asia-southeast1) prices did not extract.
- No published price was found for FPT Cloud or Viettel object storage.
- Hetzner's extra-egress unit was shown inconsistently on the page.

## Q4. Runway model: 100 / 1,000 / 10,000 / 100,000 users

### Takeaway
**Storage is not the main cost in the early years: transcription is.** At about 27.5 recorded min/user/month, gpt-4o-mini-transcribe costs about $0.083/user/month, which is $8.6k/month at 100k users. Storage at month 12 is $14–2,400. Storage grows every year and overtakes transcription only after many years at scale. Of the three storage setups, **Workspace (hot 90 days) + B2 (archive)** and **R2/B2-only** cost about 3–5× less than Workspace-only once users pass about 1,000.

### Assumptions (stated; not cited)
- Users are constant at N from month 1 with no churn, and every user records as described (worst case). Mix: 85% voice (75 MB/yr ≈ 28 min/mo) and 15% video (4.7 GB/yr ≈ 26 min/mo at 15 MB/min). Average: **0.769 GB/user/yr, 27.5 min/user/mo**.
- Transcription costs $0.003/min (given) → $0.0826/user/mo. Claude Haiku costs $0.0004/note at 1 note per 3 min → $0.0037/user/mo.
- Fixed costs: Vercel Pro $20 + 1 Workspace Standard seat $14 (kept for company email in all scenarios).
- (a) **Workspace-only**: Standard seat (2 TB), then $300 per 10 TB pack. (b) **Workspace + B2**: the last 90 days of recordings stay in Workspace; older ones go to B2 at $6.95/TB. (c) **R2-only**: $18.50/TB (new-account 2027 price), minus the 10 GB free tier.
- Egress and request fees are ignored: R2 egress is free, B2 egress is free up to 3× stored, and operation counts are small.

### Cumulative storage and storage cost/month (computed)
| Users | Stored at yr 1 / 5 / 10 / 20 | (a) Workspace $/mo at yr 1 / 5 / 10 / 20 | (b) WS + B2 | (c) R2 Standard | R2 IA / B2-only / GCS Archive at yr 20 |
|---|---|---|---|---|---|
| 100 | 0.08 / 0.38 / 0.77 / 1.5 TB | 14 / 14 / 14 / 14 | 14 / 17 / 19 / 25 | 1 / 7 / 14 / 28 | 15 / 11 / 2 |
| 1,000 | 0.77 / 3.8 / 7.7 / 15.4 TB | 14 / 314 / 314 / 614 | 18 / 39 / 66 / 120 | 14 / 71 / 142 / 284 | 154 / 107 / 18 |
| 10,000 | 7.7 / 38 / 77 / 154 TB | 314 / 1,214 / 2,414 / 4,814 | 54 / 268 / 535 / 1,069 | 142 / 711 / 1,422 / 2,844 | 1,537 / 1,069 / 184 |
| 100,000 | 77 / 384 / 769 / 1,538 TB | 2,414 / 11,714 / 23,114 / 46,214 | 1,015 / 3,152 / 5,823 / 11,166 | 1,422 / 7,111 / 14,222 / 28,444 | 15,375 / 10,686 / 1,845 |

### Total monthly cost at month 12 and break-even (computed)
Variable transcription + AI cost per month: 100 users → $9; 1k → $86; 10k → $863; 100k → $8,625.

| Users | (a) WS total/mo | (b) WS + B2 | (c) R2 | Paying users to break even @25,000₫ (≈ $0.96, minus 15% store/payment fee) | @ $3.99 (minus 15%) |
|---|---|---|---|---|---|
| 100 | $43 | $43 | $44 | ~52–54 (≈ 52% of users) | ~13 (13%) |
| 1,000 | $120 | $124 | $134 | ~147–164 (15–16%) | ~35–40 (3.5–4%) |
| 10,000 | $1,197 | $937 | $1,039 | ~1,150–1,460 (11.5–14.6%) | ~276–353 (2.8–3.5%) |
| 100,000 | $11,059 | $9,660 | $10,081 | ~11,800–13,500 (12–13.5%) | ~2,850–3,260 (2.8–3.3%) |

### Runway on personal funds, zero revenue, N users from day 1 (computed)
| Users | $1,000 lasts | $5,000 lasts |
|---|---|---|
| 100 | ~23–24 months | ~103–118 months |
| 1,000 | ~8–9 months | ~35–40 months |
| 10,000 | ~2 months | ~5–6 months |
| 100,000 | <1 month | ~1 month |

### Inferences
- **A free voice tier with unlimited transcription is the real cash drain**, not Drive storage. Each free user costs about $0.08–0.09/month in AI before storage. With 25,000₫ pricing, about 12–15% of all users must pay just to cover costs; at $3.99 it is about 3%. Options: cap free transcription (e.g. 30 min/month), transcribe only on demand, or batch transcription for free users.
- Workspace-only is cheapest up to about 2 TB (≈ 1,000 mixed users for 2.5 years), because the storage is "free" inside the seat. After that the $300 packs make it the most expensive option.
- At 25,000₫, payment fees matter a lot. App-store fees of 15–30% take $0.14–0.29 of the $0.96. Web or VN-gateway payments (MoMo/VNPay, a few %) keep more. Not verified here.

### Gaps
- Real recording minutes per active user, the free/paid share and churn are unknown, so all runway numbers scale linearly with these assumptions.
- Payment fee rates (Apple/Google 15%, MoMo/VNPay/Stripe) were not researched here; 15% is an assumption.
- Vercel Hobby's commercial-use restriction was not re-verified. Assume Pro ($20) for a paid product.

## Q5. Cost of "keep forever" (20 years) and whether a one-time legacy fee can fund it

### Takeaway
On cold tiers, keeping 20 years is cheap. 1 GB for 20 years costs $0.24 (S3 Deep Archive), $0.29 (GCS Archive), $1.67 (B2), $4.44 (R2) or $7.20 (Workspace add-on). A **$9.99 / 199,000₫ legacy fee easily funds a voice user for life**. It funds about 1 year of heavy video per fee on B2, or many years on archive tiers. It cannot fund a heavy video user who keeps recording for 20 years unless they pay per year or per GB, or the video is compressed and archived.

### Cited Findings
- Per-GB-month prices: Workspace $0.03; R2 $0.0185 (IA $0.01); B2 $0.00695; Wasabi $0.00799; GCS Coldline $0.004 and Archive $0.0012 (365-day minimum, $0.05/GiB retrieval); S3 Deep Archive $0.00099 (180-day minimum, 12–48 h restore). — [Google](https://support.google.com/a/answer/12284220?hl=en); [R2](https://developers.cloudflare.com/r2/pricing/); [B2](https://www.backblaze.com/cloud-storage/pricing); [Wasabi](https://wasabi.com/pricing); [GCS](https://cloud.google.com/storage/pricing); [AWS Glacier](https://aws.amazon.com/glacier/)

### Inferences (computed; no discounting, flat prices)
| Tier | 1 GB × 20 yr | Voice user recording 20 yr (75 MB/yr, growing) | Heavy video user recording 20 yr (4.7 GB/yr) | 1 year of heavy video kept 20 yr |
|---|---|---|---|---|
| Workspace add-on | $7.20 | $5.42 | $340 | $33.84 |
| R2 Standard | $4.44 | $3.34 | $210 | $20.87 |
| R2 IA | $2.40 | $1.81 | $113 | $11.28 |
| B2 | $1.67 | $1.26 | $79 | $7.84 |
| Wasabi | $1.92 | $1.44 | $91 | $9.01 |
| GCS Coldline | $0.96 | $0.72 | $45 | $4.51 |
| GCS Archive | $0.29 | $0.22 | $13.59 | $1.35 |
| S3 Deep Archive | $0.24 | $0.18 | $11.21 | $1.12 |
| VNG Gold | $9.23 | $6.95 | $436 | $43.38 |
- Suggested design: a **"Legacy keeping" fee of $9.99 (≈ 199,000₫ ≈ $7.65)** for each sealed album or each GB-band, not for unlimited lifetime video. Keep a B2/R2 working copy plus a GCS Archive or S3 Deep Archive "vault" copy. The vault copy for 20 years costs about $1.35 per heavy-video year, which leaves margin for price rises (R2 just rose 23%), retrieval fees ($0.05/GB GCS Archive) and a second copy.
- Archive retrieval fees mean the vault copy should be restored only for disasters. Everyday playback should come from the warm copy or a compressed proxy.

### Gaps
- Long-term storage price trends (future deflation or inflation) were not researched.
- Legal or contract aspects of promising a 20-year retention (what happens if the company closes; escrow) were not researched.

## Q6. Other cheap tricks

### Takeaway
Compressing video is the biggest lever. 480p at 0.8 Mbps cuts heavy-video storage by about 60% (4.7 → 1.9 GB/yr), and 720p at 1.5 Mbps cuts it by about 25% (→ 3.5 GB/yr). Voice is already negligible: Opus 24 kbps ≈ 0.18 MB/min, 16 kbps ≈ 0.12 MB/min. Moving recordings older than 90 days to a cold tier, and letting families download and delete, cut most of the remaining cost.

### Cited Findings
- Cold-tier minimum durations (Nearline 30 d, Coldline 90 d, Archive 365 d; Glacier Instant Retrieval 90 d; Deep Archive 180 d; R2 IA 30 d; Wasabi 90 d) mean data should move only once it is stable. — [GCS](https://cloud.google.com/storage/pricing); [AWS](https://aws.amazon.com/s3/storage-classes/); [R2](https://developers.cloudflare.com/r2/pricing/); [Wasabi](https://wasabi.com/pricing)
- B2 has no minimum duration or minimum size fees, so it is safe for data that may be deleted. — [Backblaze](https://www.backblaze.com/cloud-storage/pricing)
- Hetzner bills objects under 64 KB as 64 KB, and Glacier IR has a 128 KB minimum. Small transcript or JSON files should be bundled or kept elsewhere (e.g. in a DB). — [Hetzner](https://www.hetzner.com/storage/object-storage/); [AWS](https://aws.amazon.com/s3/storage-classes/)

### Inferences (computed)
- Video bitrate → MB/min: 2.0 Mbps = 15 (current assumption); 1.5 Mbps = 11.25; 0.8 Mbps = 6.0. At 100k users with 480p video, year-20 storage falls from about 1,538 TB to about 660 TB.
- Lifecycle rule: keep 90 days hot in Workspace/R2, then B2 or R2 IA, and after 1 year GCS Archive or Deep Archive as the vault copy. At 10k users in year 10 this means about $535/mo (WS + B2) vs $2,414/mo (Workspace-only).
- Deduplicate by content hash (re-uploads, shared family clips). A "download all and delete" export for families reduces long-term liability.
- Transcribe only once, store the text (tiny), and do not re-run AI on old recordings.

### Gaps
- No measured data on real dedup rates or how many families would delete after download.
