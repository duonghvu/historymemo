# Storage, data privacy and long-term keeping of recordings: Nhớ Lưu / HistoryMemo

Research date: 1 January 2027. This is information, not legal advice. Items marked **[LAWYER]** need a lawyer to confirm. Most sources are Google help pages, official law texts or law-firm briefings. Where a figure comes only from a secondary price-comparison site, it says so.

Scope: Lina & Daichi LLC (Wyoming, US). Backend is Google Apps Script plus a Google Workspace Shared Drive, with one folder per user. Transcripts are made with OpenAI and Claude. Users are in Vietnam first, then the US, Japan, EU, Australia, Canada, Korea and Taiwan. Recordings are family stories and may include health information.

---

## 1. Can Google Workspace Shared Drives be the storage back end for a consumer app? Limits, lapse and suspension, DPA, data location

### Takeaway
I found no clause in the Workspace terms that forbids keeping app users' files in the company's own Shared Drive. Google's own DPA (the Cloud Data Processing Addendum) covers Workspace, so the processor contract is in place. There are three structural risks. (a) The item cap per shared drive is 400,000. (b) If the subscription lapses or is cancelled, shared-drive data is deleted within about 90 days. (c) Below Enterprise Plus, Workspace only lets you pin data at rest to "US" or "Europe", never to Asia. Drive works as the live working store. It should not be the only copy of anything meant to last decades.

### Cited Findings
- **Item cap.** A shared drive holds at most 400,000 items (files, folders and shortcuts). The cap counts items, not storage used. — [Google Admin Help: Shared drive limits](https://support.google.com/a/answer/7338880). The Italian version of the same page says 500,000, so the cap may have been raised or the translation may be out of date. Check the English page. — [Google Admin Help (IT)](https://support.google.com/a/users/answer/7338880?hl=it). Stanford IT also gives 400,000. — [Stanford UIT](https://uit.stanford.edu/service/gsuite/shareddrives)
- **Upload cap.** Each user can upload and copy 750 GB to Drive in 24 hours. The cap is per user, not per drive. — [Google: Storage and upload limits for Workspace](https://support.google.com/a/answer/172541)
- **Cancelling Workspace.** After cancellation, "your users' Google Workspace data will be deleted and can't be restored". All My Drive and shared-drive data is deleted, which "can take up to 90 days", and users can't open Drive during that time. — [Google Admin Help: Cancel Google Workspace](https://support.google.com/a/answer/1230670)
- **Resubscribing.** Help pages give 51 days to resubscribe after cancelling, and 21 days with an 84-day wait for Essentials. The numbers differ by edition. — [Cancel Google Workspace](https://knowledge.workspace.google.com/admin/billing/cancel-google-workspace?authuser=0); [Cancel Essentials](https://knowledge.workspace.google.com/admin/billing/cancel-essentials?authuser=1)
- **Suspension (reseller-billed customers).** A suspended subscription can be moved to Google after 60 days. After 60 days of inactivity, the customer's data is deleted. — [Automated transfer of suspended customers](https://knowledge.workspace.google.com/reseller/workspace/customers/automated-transfer-of-suspended-customers)
- **Vault.** Vault settings are removed about 30 days after cancellation, and purged data can't be recovered. — [Google Vault help](https://support.Google.com/vault/answer/6073605)
- **Inactive accounts.** Google's 2-year inactive-account deletion "only applies to personal Google Accounts, and will not affect accounts for organizations like schools or businesses". — [Google blog: Updating our inactive account policies](https://blog.google/technology/safety-security/updating-our-inactive-account-policies/). Workspace for *Education* has its own 2-year policy. — [Workspace for Education Inactive Account Policy](https://support.google.com/a/answer/16110912). A general admin help page says Google deletes inactive Workspace accounts after notice, but I found no timeframe. — [support.google.com/a/answer/3424304](https://support.google.com/a/answer/3424304)
- **Terms structure.** The Workspace agreement is between Google and the "Customer", and the Customer must make sure its "End Users" use the services in compliance with the terms. — [Google Workspace Terms of Service](https://workspace.google.com/terms/premier_terms_gcb/). Separate developer terms, including the Google API Services User Data Policy, apply when an app asks for access to *users' own* Google data. — [same search; Google developer terms](https://developers.google.com/calendar/terms)
- **DPA.** Google's Cloud Data Processing Addendum covers Google Cloud Platform, Google Workspace and Cloud Identity. It uses GDPR's meanings of controller and processor and includes SCC modules, among them controller-to-processor and UK versions. — [Cloud Data Processing Addendum](https://cloud.google.com/terms/data-processing-terms); [Workspace DPA terms (2022)](https://workspace.google.com/terms/07072022/dpa_terms); [Google Cloud GDPR page](https://cloud.google.com/privacy/gdpr)
- **Data regions.** Business Standard, Business Plus, Enterprise Standard and Frontline get "Fundamental data regions": one data-at-rest region for the whole organization. Enterprise Plus, or the Data Regions add-on, gets per-group and per-OU regions and processing location. The only choices are **United States, Europe or No preference**. Logs and cached content are not covered. — [Data covered by data regions](https://support.google.com/a/answer/9223653); [Choose a geographic location for your data](https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data); [Workspace Updates 2021](https://workspaceupdates.googleblog.com/2021/07/fundamental-data-regions-now-available.html)

### Inferences
- The app's users are not Workspace users. They are data subjects whose files sit in Lina & Daichi's Workspace. That makes Lina & Daichi the controller and Google its processor under the DPA, which is the normal setup for SaaS built on Workspace. The Google API Services User Data Policy mainly matters if the app also signs users in with Google OAuth and reads *their* Drive. It does not matter for files in the company's own Shared Drive. **[LAWYER]** Confirm that consumer-facing B2C storage in a Workspace Business plan doesn't breach the Acceptable Use Policy or the "internal business use" wording of the current Service-Specific Terms. I could not read the full current text.
- **Capacity.** At one folder per user plus about 5–30 files each (audio, transcripts, Docs, PDFs), one shared drive reaches the 400,000 cap at roughly 13,000–80,000 users. Plan to shard: for example, one shared drive per country or per 10,000 users.
- **Single point of failure.** A missed payment, a card failure or a policy suspension can start a 60–90-day path to *permanent deletion of every family's recordings*. That alone justifies a second, independent archive copy outside Google Workspace.
- **Data location.** Workspace cannot hold data in Vietnam, Japan or Korea. Fundamental data regions (US/EU) are available from Business Standard upward, which the company may already have.

### Gaps
- I couldn't verify "100 shared drives per user", Drive API per-user or per-project quotas, or Apps Script runtime and URL-fetch quotas. The developers.google.com quota pages weren't fetched.
- I found no explicit Workspace AUP or Service-Specific Terms clause about B2C storage, either for or against.
- The current English shared-drive item cap is 400,000 or 500,000. The sources conflict.

---

## 2. Privacy laws: which ones restrict storing data in Google's US data centres?

### Takeaway
No market on the list flatly bans storing data in the US for a small consumer app. Most require **paperwork, notice or consent** for transfers abroad.
- **Vietnam** is the strictest. Storing data offshore is itself a "cross-border transfer" that needs a transfer impact assessment dossier filed with the Ministry of Public Security within 60 days. Health data is "sensitive" and needs explicit consent. Data localization under the Cybersecurity Law applies only after a written request from the Ministry.
- **Japan** needs either consent for foreign transfers, with information about the destination country's regime, or the "equivalent measures" route.
- **EU (GDPR)**: a US controller that collects data directly from EU users doesn't need to self-certify under the DPF. It needs an Art. 27 EU representative and must follow GDPR. Its processor Google has a DPA with SCCs.
- **US**: Washington's My Health My Data Act applies to businesses of any size if health data is involved.

### Cited Findings
**Vietnam**
- The Law on Personal Data Protection No. 91/2025/QH15 was enacted on 26 June 2025 and took effect on 1 January 2026. Decree 356/2025/ND-CP (31 December 2025) implements it and replaces Decree 13/2023. — [EY Vietnam legal alert, March 2026](https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-march-2026-decree-no-356-2025-nd-cp-providing-detailed-guidance-for-implementation-of-personal-data-protection-law); [Law text, LuatVietnam](https://english.luatvietnam.vn/dan-su/law-on-personal-data-protection-law-no-91-2025-qh15-405135-d1.html)
- "Cross-border transfer" includes direct transfers, **offshore storage, cloud-based processing** and onward processing of data collected in Vietnam. The impact assessment dossier must be filed within 60 days of the transfer starting, through the MPS portal. Authorities review it within 15 days. — [Vietnam Briefing: Decree 356](https://www.vietnam-briefing.com/news/vietnam-personal-data-protection-regulation-decree-356.html); [China Briefing](https://www.china-briefing.com/china-outbound-news/vietnam-personal-data-protection-regulation-decree-356)
- Compared with Decree 13, the dossier now also needs internal PDP policies, procedures and templates. — [EY](https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-march-2026-decree-no-356-2025-nd-cp-providing-detailed-guidance-for-implementation-of-personal-data-protection-law)
- Sensitive data includes health records and biometric data. Consent is mandatory for processing health data, with limited exceptions. — [Vietnam Briefing](https://www.vietnam-briefing.com/news/vietnam-personal-data-protection-regulation-decree-356.html); [DLA Piper Data Protection: Vietnam](https://www.dlapiperdataprotection.com/?c=VN&t=law)
- **Deadlines** under Decree 356:
  - Acknowledge a data subject request within 2 working days.
  - Access or rectification: 10 days.
  - Withdrawal of consent: 15 days.
  - **Deletion: 20 days**, extended where third parties are involved.
  - Some records must be kept for at least 5 years.
  - Breaches involving sensitive data must be reported to the regulator within 72 hours.

  — [Vietnam Briefing](https://www.vietnam-briefing.com/news/vietnam-personal-data-protection-regulation-decree-356.html)
- **Small-business relief.** Micro-enterprises are exempt from appointing a DPO and from impact assessments. Small enterprises and startups get a 5-year grace period from 1 January 2026 for the DPO and operational standards, *only if* they do not directly process sensitive data, do not handle data of more than 100,000 people, and are not data-processing service providers. — [Vietnam Briefing](https://www.vietnam-briefing.com/news/vietnam-personal-data-protection-regulation-decree-356.html)
- **Fines.** Up to 5% of the previous year's revenue for serious cross-border-transfer violations. — [EY](https://www.ey.com/en_vn/technical/tax/tax-and-law-updates/legal-alert-march-2026-decree-no-356-2025-nd-cp-providing-detailed-guidance-for-implementation-of-personal-data-protection-law). Up to VND 3 billion for general non-compliance. — [KPMG](https://assets.kpmg.com/content/dam/kpmg/vn/pdf/2025/07/exploring-vietnam-personal-data-protection-law.pdf)
- **Data localization.** The revised Cybersecurity Law No. 116/2025/QH15 was passed on 10 December 2025 and took effect on **1 July 2026**. It keeps the 2018 localization rules, including that foreign service providers set up a representative office. — [MLex](https://www.mlex.com/mlex/articles/2420250/vietnam-passes-revised-cybersecurity-law-retains-data-localization-rules); [Rajah & Tann](https://www.rajahtannasia.com/viewpoints/law-on-cybersecurity-comes-into-operation-on-1-july-2026-establishing-a-unified-legal-framework-on-cybersecurity-and-network-information-security-in-vietnam/); [Duane Morris](https://blogs.duanemorris.com/vietnam/2026/01/08/vietnam-law-on-cybersecurity-2026-what-you-must-know/)
- Under the previous Decree 53/2022, foreign firms in about 10 regulated service categories had to localize only **after a written request** from the MPS cybersecurity department. They then had 12 months to store data in Vietnam and open a branch or representative office, and had to keep data for at least 24 months. — [Allens](https://www.allens.com.au/insights-news/insights/2022/08/Vietnam-issues-new-guidance-on-data-localisation-requirement/); [CMS](https://cms.law/en/hkg/legal-updates/vietnam-s-new-cybersecurity-law-requiring-data-localisation-to-take-effect-on-1-october-2022); [Tilleke & Gibbins](https://www.tilleke.com/insights/decree-53-provides-long-awaited-guidance-on-implementation-of-vietnams-cybersecurity-law/7/) *(2022, older info)*
- The 2025 law also bans using AI to forge images, voices or videos of others for illegal purposes. — [Duane Morris](https://blogs.duanemorris.com/vietnam/2026/01/08/vietnam-law-on-cybersecurity-2026-what-you-must-know/)

**Japan (APPI)**
- Art. 28: transferring personal data to a third party in a foreign country generally needs the individual's prior consent, plus information about the destination country's data protection regime. The alternatives are an adequacy-recognized country or "equivalent measures". — [Baker McKenzie: Japan international data transfer](https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/asia-pacific/japan/topics/international-data-transfer); [Morgan Lewis](https://www.morganlewis.com/pubs/restrictions-on-the-provision-of-personal-data-to-third-parties-outside-japan)
- Using a cloud service may not count as "entrustment" if the provider doesn't handle the data, but the business keeps its security-control duties. — [Baker McKenzie: overseas hosting](https://resourcehub.bakermckenzie.com/en/resources/cloud-compliance-center/apac/japan/topics/overseas-hosting)

**US: Washington My Health My Data Act (MHMDA)**
- Applies to "small businesses" as well, with the same substantive duties. The deadline for small businesses was 30 June 2024. Collecting consumer health data needs consent for a specified purpose unless it is necessary to provide the requested service. Sharing needs separate consent. Any violation is a per se violation of the Washington Consumer Protection Act, with a **private right of action**. Voice recordings count as biometric data only if "an identifier template can be extracted". — [IAPP overview](https://iapp.org/resources/article/washington-my-health-my-data-act-overview); [CCIA summary](https://ccianet.org/wp-content/uploads/2023/10/CCIA-Summary-Washington-My-Health-My-Data-Act.pdf); [RCW 19.373](https://lawfilesext.leg.wa.gov/Law/RCWPDF/RCW%20%2019%20%20TITLE/RCW%20%2019%20.373%20%20CHAPTER/RCW%20%2019%20.373%20%20COMBINEDCHAPTER.pdf)

**EU (GDPR) and Google's processor role**
- Google's DPA plus SCC modules cover Workspace. — [Cloud DPA](https://cloud.google.com/terms/data-processing-terms); [Google Cloud GDPR](https://cloud.google.com/privacy/gdpr)

### Inferences
- **Vietnam, practical reading [LAWYER]:**
  1. Keeping Vietnamese users' recordings in Google's US data centres is a cross-border transfer. It is allowed, but it needs a transfer impact assessment dossier filed with A05/MPS within 60 days.
  2. Recordings about memory problems are health data, so the startup grace period probably does **not** apply ("directly process sensitive data").
  3. Explicit, separate consent for sensitive data and for transfer abroad is needed.
  4. Deletion requests must be completed within 20 days, including in backups and archives. This conflicts with immutable Object-Lock archives unless crypto-shredding (per-user encryption keys) is used.

  Localization is triggered only by a written MPS request, so a small US app is unlikely to be forced to localize at first. Having a Vietnamese cloud as a fallback is still prudent.
- **GDPR [LAWYER]:** Lina & Daichi collects data directly from EU users, so GDPR applies directly under Art. 3(2). Self-certifying to the EU-US DPF is **not required** for this direct-collection model. The DPF is a tool for EU exporters sending data to US importers. An **Art. 27 EU representative** is probably required. Health data is special-category data (Art. 9) and needs explicit consent. GDPR's storage-limitation principle (Art. 5(1)(e)) is satisfied if keeping the data *is the service* the user asked for (legacy keeping) and it is deleted on request.
- The transcription vendors, OpenAI and Anthropic, are further processors or sub-processors and further cross-border transfers. They belong in the Vietnam dossier, the privacy notice and the APPI consent text.
- **Australia, Korea, Canada, Taiwan, CCPA:** not researched in depth in this pass. From general knowledge, Korea's PIPA needs consent or notice for overseas transfer. Australia's APP 8 makes the sender accountable for the overseas recipient. Canada's PIPEDA allows transfers with notice and accountability, but Québec's Law 25 needs a privacy impact assessment. CCPA applies only above its thresholds (about $25M+ revenue or 100k+ consumers), which a startup is unlikely to meet early on. **These need sourcing and [LAWYER] confirmation.**

### Gaps
- I found no source on how PDPL or Decree 356 treat **data of a deceased person** or relatives' rights. The full Vietnamese text needs checking.
- I did not check whether Lina & Daichi LLC appears on the DPF list, and I found no explicit confirmation of Google's DPF certification in this pass. Check dataprivacyframework.gov.
- No primary sources were fetched for Korea PIPA, Australia, Canada, Taiwan or CCPA.
- I didn't confirm whether the Cybersecurity Law 2025 implementing decree changed which foreign service categories must localize.

---

## 3. Long-term keeping: what do comparable services promise, and what should Nhớ Lưu promise?

### Takeaway
Competitors avoid promising a number of years. Remento promises that existing stories stay viewable "forever" even without a subscription. StoryWorth promises exports ("never locked in"). Big platforms rely on legacy-contact tools rather than year promises. Nhớ Lưu should promise *keeping while the account exists, plus a defined grace period, plus guaranteed export and a shutdown plan*, not "forever".

### Cited Findings
- **Remento:** "If you don't renew, you keep all your existing content… all your existing stories and projects remain safely stored and viewable forever." Downloads work without a subscription, and printed-book QR codes "work permanently". — [Remento Help](https://help.remento.co/en/articles/9749302-why-is-remento-a-subscription-and-what-happens-if-i-don-t-renew)
- **StoryWorth:** You can download a PDF backup of your stories at any time. "You're never locked in." Stories are encrypted in the database. I found no stated retention period after cancellation. — [StoryWorth privacy](https://welcome.storyworth.com/privacy); [StoryWorth help](https://help.storyworth.com/en_US/when-does-my-subscription-end)
- **Apple Legacy Contact:** The account holder creates an access key and shares it while alive. After death the contact presents the key plus a death certificate and gets access to photos, messages and files, but not Keychain or purchases. — [Apple Support 102631](https://support.apple.com/102631)
- **Google Inactive Account Manager:** The user picks an inactivity period of 3–18 months. Google then emails chosen contacts access to approved data, or deletes the account. — [Android Authority](https://androidauthority.com/data-after-death-google-facebook-apple-3088700); [ABC News tech tip](https://abcnews.go.com/Technology/wireStory/tech-tip-prepare-online-accounts-die-115106418)
- **Facebook:** Memorialization or deletion. A legacy contact can pin a post, change photos and, if enabled, download shared content. Proof of death is needed. — [Nolo](https://www.nolo.com/legal-encyclopedia/how-to-add-legacy-contacts-to-your-accounts.html); [FindLaw](https://www.findlaw.com/forms/resources/estate-planning/how-to-handle-social-media-accounts-after-death.html)
- **Google personal accounts** are deleted after 2 years of inactivity. Business and Workspace accounts are excluded. — [Google blog](https://blog.google/technology/safety-security/updating-our-inactive-account-policies/)

### Inferences (recommended policy wording, a draft for a lawyer to review)
- **Active account:** recordings are kept for as long as the account exists. No time limit while the account is active or a family plan is paid.
- **Lapsed or free plan:** existing stories stay viewable and downloadable for at least **10 years** after the last payment or login. Nhớ Lưu emails the owner and the legacy contact at 9 years, and also 90 and 30 days before deletion.
- **Death:** the user names a "Người giữ ký ức" (legacy keeper) or a family admin, the same pattern as Apple and Facebook. With proof of death, the keeper gets a download or ownership transfer. Without a keeper, the lapsed-account rule applies.
- **Exports always free:** MP3/M4A (or the original audio), MP4, a PDF book and DOCX transcripts as a ZIP, at any time.
- **Company-shutdown promise:** at least 180 days' notice, bulk exports for every family, and a prepaid escrow or reserve to fund the shutdown.
- **Optional "time capsule":** USB or M-DISC sent to the family. I found no sources on M-DISC longevity in this pass.
- Don't promise "forever" or "100 years" in contracts. Remento's "forever" is a marketing promise that will be hard to keep if the company folds.
- Deletion requests (Vietnam: 20 days; GDPR: "without undue delay") override all of the above.

### Gaps
- Ancestry and FamilySearch retention terms were not fetched.
- I found no source on escrow or "perpetual fund" models used by digital-legacy startups.

---

## 4. Durability and format

### Takeaway
Keep the original upload, plus a preservation master in WAV (PCM), which the Library of Congress lists as preferred for audio, or FLAC (lossless). Use a compressed copy (AAC/M4A or Opus) for playback. For video, MP4 was added to the LoC "Acceptable" list in its 2025–2026 Recommended Formats Statement.

### Cited Findings
- The LoC Recommended Formats Statement lists "highest native resolution PCM WAVE file available" as preferred for digital audio. The 2025–2026 changelog added MPEG-4 (.mp4) as Acceptable for video. — [LoC RFS audio](https://loc.gov/preservation/resources/rfs/audio.html); [LoC RFS changelog 2025](https://loc.gov/preservation/resources/rfs/RFS-ChangeLog-2025.pdf); [LoC RFS moving image](https://loc.gov/preservation/resources/rfs/moving.html)
- FLAC (lossless, 44.1 kHz/16-bit or higher) appears alongside WAV in a University of Wisconsin list based on the 2019–2020 RFS. This is older and secondary. — [UW Digital Collections](https://www.library.wisc.edu/uwdcc/documentation/file-formats)
- NARA recommends recording or digitizing audio with an uncompressed lossless codec such as WAV-PCM. — [NARA FAQ](https://www.archives.gov/records-mgmt/initiatives/dav-faq.html)

### Inferences
- **Size arithmetic (mine):**
  - Opus at 32 kbps is about 14 MB per hour.
  - AAC at 64 kbps is about 29 MB per hour.
  - FLAC mono 16-bit/44.1 kHz is about 150–200 MB per hour.
  - WAV mono 16-bit/44.1 kHz is about 318 MB per hour.

  For speech, a pragmatic middle path is to keep the *original upload*, which from phones is usually AAC/M4A, unchanged as the master, and only *add* FLAC if storage is cheap. Re-encoding lossy audio to WAV doesn't improve quality.
- **3-2-1 backup:** copy 1 in Drive (live). Copy 2 in an object store at a *different provider* with versioning or Object Lock. Copy 3 as the family's own download or USB. Store a SHA-256 checksum per file in a manifest (in the Sheet or alongside the file) and re-verify it each year.

### Gaps
- I did not read the full LoC audio and video preference tables, so the tier of FLAC, Opus and AAC in the current RFS is unconfirmed.
- I found no authoritative M-DISC lifespan source.

---

## 5. Separate cloud options for long-term keeping

### Takeaway
Cold archive storage costs about $1–4 per TB per month (AWS Glacier Deep Archive, GCS Archive). Readable "warm" stores cost about $6–15 per TB per month (Backblaze B2, Cloudflare R2). Even 10,000 users × 2 hours of audio is under 1 TB, so storage cost is trivial. The deciding factors are independence from Workspace, region (Singapore/Tokyo, or Vietnam if localization is ever required) and the deletion and immutability features.

### Cited Findings
- **GCS:**
  - Archive class is about $0.0012 per GiB-month in us-central1 and about $0.003 in the US multi-region.
  - Coldline is about $0.004 per GiB-month in us-central1.
  - Archive has a **365-day minimum** storage duration and a **$0.05/GiB retrieval** fee.
  - Singapore and Tokyo prices weren't in the extracted page text.

  — [Google Cloud Storage pricing](https://cloud.google.com/storage/pricing)
- **AWS S3 Glacier Deep Archive:** about $0.99 per TB-month, with a 180-day minimum. *Secondary source.* — [tech-insider R2 vs S3 vs B2](https://tech-insider.org/cloudflare-r2-vs-s3-vs-backblaze-b2-2026); [Object storage pricing index](https://hackceleration.com/labs/pricing-index/object-storage-pricing)
- **Backblaze B2:** about $6–6.95 per TB-month. The sources disagree on whether a 2026 price rise happened. Free egress up to 3× the stored amount. *Secondary.* — [tech-insider](https://tech-insider.org/cloudflare-r2-pricing-15-to-18-50-per-tb-vs-s3-b2-wasabi-tigris/); [Cheapest Object Storage 2026](https://www.techplained.com/cheapest-object-storage-2026)
- **Cloudflare R2:** about $15 per TB-month with zero egress, and a reported increase to $18.50. The sources conflict on the date (1 January or 15 March 2027). Infrequent Access is about $10 per TB. *Secondary, verify.* — [tech-insider](https://tech-insider.org/cloudflare-r2-pricing-15-to-18-50-per-tb-vs-s3-b2-wasabi-tigris/)
- **Vietnam:**
  - VNG Cloud vStorage has 4 tiers (High Performance, Gold, Instant Archive, Archive). Its official billing page lists 1,000, 1,400, 530 and 742 VND per GB-month, but the tier for each price wasn't clear. — [VNG Cloud docs: pricing](https://docs.vngcloud.vn/vng-cloud-document/vstorage/object-storage/cach-tinh-phi); [VNG vStorage](https://www.vngcloud.vn/en/product/vstorage)
  - Viettel IDC object storage runs on Cloudian, and its prices aren't clearly published. — [Cloudian press](https://cloudian.com/press/viettel-idc-chooses-cloudian-object-storage-as-foundation-for-service-offerings.md); [GreenNode blog](https://greennode.ai/blog/object-storage-viet-nam-gia-do-tre)
  - VNPT Smart Cloud is about 900 VND per GB-month. *Secondary.* — [GreenNode blog](https://greennode.ai/blog/object-storage-viet-nam-gia-do-tre)

### Inferences
- Roughly 1,000 VND/GB is about US$0.04/GB, or about **US$40 per TB-month**. Vietnamese object storage costs about 3–40 times more than US cold storage. It is still cheap at this app's scale, but it's worth using only if localization is triggered.
- **Recommended:** a GCS bucket in **asia-southeast1 (Singapore)**, which is close to Vietnam, under the *same* Google Cloud DPA. Use the Archive or Coldline class, Object Versioning and Bucket Lock / retention policy. Pay for it through a *separate Google Cloud billing account*, not the Workspace subscription. This avoids the 90-day Workspace cancellation path. If you want provider diversity, use Backblaze B2 with Object Lock, or AWS Deep Archive in ap-southeast-1, as a third copy.
- **Immutability versus deletion rights:** Object Lock or Bucket Lock blocks the 20-day deletion duty under Vietnamese law and the GDPR erasure right. Either use short retention locks (for example 30 days, ransomware protection only) or per-user encryption keys that are destroyed on request (crypto-shredding). **[LAWYER]** Confirm that crypto-shredding counts as deletion under PDPL.

### Gaps
- No official price pages were fetched for B2, R2, Wasabi, AWS, FPT Cloud or CMC Cloud. DPAs and encryption features of the Vietnamese clouds were not verified.
- GCS Singapore and Tokyo Archive prices weren't extracted.

---

## Bottom line (synthesis; the architecture is my recommendation)

1. **Live store:** keep the Workspace Shared Drive, which works today. Set the Fundamental data region (US) if it's available on the plan. Shard into several shared drives well before 400,000 items.
2. **Archive copy (essential):**
   - A nightly Apps Script job copies new audio and video plus the transcript JSON and PDF to a **GCS bucket in Singapore** (Archive/Coldline, versioning, short retention lock). It is billed separately from Workspace.
   - Optionally add a third copy on Backblaze B2 or AWS Deep Archive.
   - Keep SHA-256 manifests.
3. **Family copy:** export at any time (original audio, MP3, MP4, PDF book, DOCX). Optionally a USB or M-DISC "time capsule".
4. **Retention promise:**
   - Kept while the account is active.
   - At least 10 years after it lapses, with warnings.
   - Transferred to a named legacy keeper on death.
   - Deleted within 20 days of a valid request.
   - At least 180 days' notice and full export if the service shuts down.
5. **Compliance to-dos [LAWYER]:**
   - Vietnam: cross-border transfer impact assessment dossier, separate consent for health data and transfer abroad, 72-hour breach plan.
   - EU: Art. 27 representative and explicit consent under Art. 9.
   - Japan: consent text naming the destination countries (US/Singapore) and processors (Google, OpenAI, Anthropic).
   - US: Washington MHMDA consumer-health-data privacy policy.
