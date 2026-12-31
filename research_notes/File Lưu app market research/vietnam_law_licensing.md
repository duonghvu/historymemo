# Vietnam legal & licensing requirements for "File Lưu" (foreign-operated memory/diary app)

*Research notes as of 2026-12-30. This is information, not legal advice. Most sources are law-firm and consultancy summaries, not the official Vietnamese texts. A Vietnamese lawyer should confirm every point marked ⚖️ before launch.*

Context assumed: a US (Wyoming) LLC with no Vietnamese entity. The app records voice and video diaries, auto-transcribes them, and stores them in Google Drive or cloud storage outside Vietnam. Target users include people with memory problems (schizophrenia, dementia). Sign-up asks for name, gender and birth year, plus optional email, phone or Zalo. Users share via Zalo or Messenger links. A paid tier of about 25,000–99,000 VND per month is possible.

---

## 1. Personal Data Protection Law (Law 91/2025/QH15) + Decree 356/2025 — what applies

### Takeaway
The PDPL (in force 1 Jan 2026) and Decree 356/2025 (in force 1 Jan 2026, replaced Decree 13/2023) apply to File Lưu even though it is offshore. Penalties have applied since Decree 330/2026 took effect on 19 Aug 2026.

**Health status is sensitive personal data.** A memory app aimed at schizophrenia or dementia users is likely to hold health data. That would remove the small-business/startup exemption from the impact-assessment and DPO duties.

**The cross-border transfer dossier applies anyway.** Storing data in Google Drive or US cloud is a cross-border transfer. Commentators report that the small-business exemption does not cover this dossier. It must be filed within 60 days of the first transfer.

### Cited Findings
**Laws and dates**
- Decree 356/2025/ND-CP was issued 31 Dec 2025 and took effect 1 Jan 2026. It replaced Decree 13/2023/ND-CP and guides the PDPL — [Frasers Law, Jan 2026](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)
- The PDPL was passed 26 June 2025 and took effect 1 Jan 2026. The Ministry of Public Security (MPS) enforces it — [Tilleke & Gibbins summary](https://www.tilleke.com/?p=781804)

**Sensitive data and consent**
- Decree 356 Art. 4.1 lists sensitive personal data. It includes (d) "Health status" and (dd) "Biometric data and genetic characteristics". Other items include private life and secrets, sexual life or orientation, political and religious views, financial/banking data, location data, and telecom/online-tracking data. **Voice is not listed separately**, and the English translation does not define "biometric" — [LuatVietnam English text of Decree 356](https://english.luatvietnam.vn/decree-no-356-2025-nd-cp-dated-december-31-2025-of-the-government-detailing-a-number-of-articles-and-measures-for-the-implementation-of-the-law-on-p-422896-doc1.html)
- Sources disagree on the count of sensitive categories (12 vs 13 groups). The Vietnamese text of Art. 4(1) is the authority — [search summary of vntt.com.vn / marketresearchvietnam](https://vntt.com.vn/en/tin-tuc/sensitive-personal-data/)
- Consent methods allowed (Decree 356 Art. 6.1):
  - in writing;
  - by recorded phone call;
  - by SMS consent syntax;
  - via email, website, platform or app "with technical mechanisms" (this would cover in-app tick-box consent).

  For sensitive data, the data subject must be told that the data is sensitive (Art. 6.4) — [LuatVietnam Decree 356](https://english.luatvietnam.vn/decree-no-356-2025-nd-cp-dated-december-31-2025-of-the-government-detailing-a-number-of-articles-and-measures-for-the-implementation-of-the-law-on-p-422896-doc1.html)

**Data subject requests**
- Response deadlines under Decree 356:
  - Initial response with procedure info: within 2 working days.
  - Withdrawal of consent, restriction or objection: 15 days (20 if a processor is involved).
  - Access, rectification or provision: 10 days (15 if a processor is involved).
  - Erasure: 20 days (30 if a processor is involved).
  - One extension is allowed.

  — [Frasers Law](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)

**Impact assessment (DPIA)**
- Decree 356 Art. 19: prepare the DPIA dossier from the start of processing on Form 02a/02b. File one original with the MPS specialised personal-data-protection agency within **60 days from the start of processing**. The agency responds within 15 days — [LuatVietnam Decree 356](https://english.luatvietnam.vn/decree-no-356-2025-nd-cp-dated-december-31-2025-of-the-government-detailing-a-number-of-articles-and-measures-for-the-implementation-of-the-law-on-p-422896-doc1.html)

**Cross-border transfer dossier**
- Decree 356 Art. 18: cross-border transfer impact assessment on Form 01a/01b. File within **60 days from the transfer**. The agency responds within 15 days, and you get 30 days to fix an incomplete dossier — [LuatVietnam Decree 356](https://english.luatvietnam.vn/decree-no-356-2025-nd-cp-dated-december-31-2025-of-the-government-detailing-a-number-of-articles-and-measures-for-the-implementation-of-the-law-on-p-422896-doc1.html)
- Decree 356 Art. 20 on updating dossiers: update every 6 months from the first submission when a new purpose arises or a party changes. Update within 10 days for reorganisation, a change of service provider or a change of business lines. Use Form 03a/03b — [LuatVietnam Decree 356](https://english.luatvietnam.vn/decree-no-356-2025-nd-cp-dated-december-31-2025-of-the-government-detailing-a-number-of-articles-and-measures-for-the-implementation-of-the-law-on-p-422896-doc1.html)
- Routine use of foreign SaaS or cloud infrastructure can count as a cross-border transfer — [Lawzana / flaw.vn via search summary](https://flaw.vn/en/vietnam-cross-border-personal-data-transfer-rules/)
- Decree 356 adds new exemptions from the cross-border transfer assessment. None fits a diary app:
  - journalism;
  - data already lawfully disclosed;
  - emergencies to protect life or health;
  - cross-border HR management;
  - contract, logistics, payment, visa and scholarship procedures.

  — [Frasers Law](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)

**Small-business / startup exemption (Decree 356, per Frasers comparison table)**
- What is exempt: (a) appointing a DPO or data-protection department, or hiring a data-protection service; and (b) processing impact assessments.
- Who qualifies: business households, micro and small enterprises, and start-ups.
- How long: small enterprises and start-ups get **5 years from 1 Jan 2026**. Business households and micro enterprises are **fully exempt**.
- **Not eligible** if the business:
  - provides personal-data-processing services;
  - **directly processes sensitive personal data**; or
  - processes data of **≥100,000 data subjects** (cumulative).

  — [Frasers Law](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)
- Commentators say the exemption list does **not** include the Art. 20 cross-border dossier or the 72-hour breach notification. Another commentator lists the transfer assessment as exempt. **The sources conflict.** A third source says eligibility depends on Vietnamese enterprise-size criteria, so an overseas startup should not assume it qualifies — [search summaries of flaw.vn / lawzana / recordinglaw](https://flaw.vn/en/vietnam-cross-border-personal-data-transfer-rules/); [Lawzana](https://lawzana.com/articles/vietnam/vietnam-data-laws-compliance-for-foreign-tech-companies-2026-1684)

**Data-processing services and DPO qualifications**
- Decree 356 adds a new regulated category, "personal data processing services". It includes "automated data processing using AI, big data…", and providers need a certificate of eligibility — [Frasers Law](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)
- If a DPO is required, they need a college degree, 2+ years of relevant experience and PDP training. An outsourced DPO-service firm needs at least 3 qualified staff — [Frasers Law](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)

**Penalties: Decree 330/2026 (issued and effective 19 Aug 2026)**
- Maximum fines:
  - Consent violations: up to VND 70 million.
  - DPIA violations: up to VND 100 million.
  - Breach-notification violations: up to VND 80 million.
  - DPO/department violations: up to VND 30 million.
  - Cross-border transfer impact assessment violations: up to **5% of preceding-year revenue or VND 3 billion**.
  - Other breaches: up to VND 3 billion.
- Additional sanctions: deletion of data collected without consent, confiscation of profits, and suspension of processing or transfers until the filing is made.
- The decree reaches offshore companies providing internet, online-content or cross-border services that process data of Vietnamese citizens.

  — [Tilleke & Gibbins](https://www.tilleke.com/?p=781804)
- Note: Tilleke's USD conversions are internally inconsistent (e.g., VND 100M shown as both ~USD 3,774 and ~USD 1,132 in different summaries). Rely on the VND figures — [Tilleke](https://www.tilleke.com/?p=781804)
- The "10× revenue for buying/selling personal data" figure comes from Tilleke's June 2025 analysis of the PDPL. I did not confirm it in the Decree 330 text — [Tilleke search summary](https://www.tilleke.com/?p=781804)

### Inferences
**Sensitive data**
- **Health data is likely.** A product marketed to "people with schizophrenia/memory loss" and holding diaries about their condition will very likely process "health status" data. That makes it ineligible for the small-business exemption, so a DPIA plus a DPO or outsourced DPO service would be required.
- **How to reduce this ⚖️:**
  - Market File Lưu as a general life-story and diary app for everyone, including older people.
  - Do not collect diagnosis fields.
  - Do not tag users as patients.

  Diaries may still contain health information that users enter themselves. A lawyer must advise whether incidental health content in free-form diaries counts as "directly processing sensitive data".
- **Voice and video as biometric:** these are not clearly biometric if used only as recordings and not for identification (no voice-print or face-recognition matching). Avoid any voice or face login or identification features ⚖️.

**Filings**
- **Cross-border dossier is the most certain obligation.** Data stored on Google Drive or US servers is transferred abroad, so plan to file Form 01a/01b within 60 days of launch (first transfer).
- **Self-preparation is possible.** Vietnamese PDP consultants commonly prepare these dossiers. I found no reliable published price, so get quotes.
- **Penalty exposure** for a tiny startup is mainly the fixed VND caps (tens of millions of VND, i.e., a few thousand USD per violation). The 5%-of-revenue cap matters mainly for cross-border transfer violations.

**Users with memory problems**
- Some users may have limited or lost civil act capacity. Consent should then come from the legal representative or guardian ⚖️ (see Gaps).
- Practical design steps:
  - a clear Vietnamese consent screen;
  - an explicit "dữ liệu nhạy cảm" (sensitive data) notice if health content is foreseeable;
  - a caregiver/guardian consent flow.

**AI transcription**
- Using a third-party AI transcription API on user audio could involve a "data processor" and another cross-border transfer. Disclose it in the privacy notice and the dossier.
- It is unclear whether File Lưu itself becomes a "personal data processing service" needing a certificate. It probably does not, because it processes its own users' data rather than offering processing as a service to others ⚖️.

### Gaps
- I could not read the full Vietnamese text of PDPL Art. 38 or the Decree 356 exemption article. The exemption details rely on the Frasers comparison table.
- I found no source on whether a foreign (non-Vietnamese) entity can claim "small enterprise/startup" status.
- I found no source on the consent mechanism for persons with lost or limited civil act capacity or cognitive difficulties under Decree 356. That part of the LuatVietnam page was truncated.
- I found no authoritative statement on whether voice recordings count as "biometric data".
- I found no published cost for preparing a DPIA or cross-border dossier, or for hiring an outsourced DPO, in Vietnam.
- The breach-notification deadline under the PDPL is reported as 72 hours by secondary sources, but I did not verify it in the decree text.

---

## 2. Data localisation (Cybersecurity Law 2018 / Decree 53/2022 → new Cybersecurity Law 116/2025)

### Takeaway
Under Decree 53/2022, a **foreign** provider had to store data locally or open a local office only after a written order from the Minister of Public Security, issued when its service had been used to break the law. The provider then had 12 months to comply.

The new Cybersecurity Law 116/2025 (in force **1 Jul 2026**) keeps the localisation and branch/representative-office rules for foreign internet service providers that process Vietnamese users' data. These rules are subject to Government implementing decrees, which I could not fully verify.

### Cited Findings
- Decree 53/2022: a foreign enterprise is subject to local storage and a local office only if **all** conditions are met. It must operate in one of ten listed service fields, **its service must have been used to violate cybersecurity law**, and the Minister of Public Security must issue a **written order**. It then has 12 months to comply. Minimum storage is 24 months, and the form of storage is the enterprise's choice — [Allens](https://www.allens.com.au/insights-news/insights/2022/08/Vietnam-issues-new-guidance-on-data-localisation-requirement/); [Tilleke](https://www.tilleke.com/insights/decree-53-provides-long-awaited-guidance-on-implementation-of-vietnams-cybersecurity-law/)
- Domestic (Vietnamese) enterprises face storage duties under Decree 53 without the trigger conditions. Commentators differ on how broad that is — [Freshfields](https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/data-localisation-in-vietnam-highlights-under-decree-53-and-decree-13-102iulg)
- Cybersecurity Law No. 116/2025/QH15 was passed 10 Dec 2025 and took effect 1 Jul 2026. It applies to "local and foreign enterprises providing services relating to telecommunications networks, the Internet, and value-added services in cyberspace" that "collect, analyse, or process personal data or user-generated data in Vietnam". These must store such data in Vietnam. Foreign enterprises must "establish a branch or representative office in Vietnam", "subject to implementing regulations issued by the Government" — [Allen & Gledhill](https://www.allenandgledhill.com/perspectives/publications/bulletins-vietnam/2026/vietnam-s-new-cybersecurity-law-to-come-into-effect-1-july-2026/)
- MLex also reports that the new law retains localisation for foreign providers, including the representative-office requirement — [MLex](https://www.mlex.com/mlex/articles/2420250/vietnam-passes-revised-cybersecurity-law-retains-data-localization-rules)
- One secondary source says a package of implementing decrees has been issued since 19 Aug 2026, and that Decree 53 still governs some pending matters. This is unverified — [search summary (nhimg.org / Duane Morris)](https://blogs.duanemorris.com/vietnam/?p=1842)

### Inferences
- In practice, small foreign apps have historically been affected only once an MPS order is issued. Unless the 2026 implementing decrees removed the trigger mechanism, a small app storing data in the US is low-risk in the short term ⚖️.
- If File Lưu later creates a Vietnamese entity, that **domestic** entity may face direct local-storage duties. Factor in Vietnamese cloud hosting (e.g., Viettel/VNPT/FPT cloud) when budgeting for that stage.

### Gaps
- I did not verify the text of the 2026 implementing decree(s) under Law 116/2025. It is unknown whether the "written-order trigger" for foreign providers survived, and whether there are size or user-count thresholds.

---

## 3. Does a foreign company need a Vietnamese entity, licence or registration?

### Takeaway
**Decree 147/2024**
- No general licence is needed just to make an app available to Vietnamese users from abroad.
- Decree 147/2024 (in force 25 Dec 2024) applies to offshore "cross-border public information" services only above **100,000 monthly visits from Vietnam for 6 consecutive months**, or if the provider leases data storage in Vietnam. Covered providers must notify the authorities, and social networks must authenticate users by Vietnamese phone number.
- Private sharing of a diary link via Zalo or Messenger is not obviously "public information" or a "social network".

**E-commerce Law**
- The new E-commerce Law 122/2025 plus Decree 248/2026 (in force **1 Jul 2026**) requires MOIT registration and local presence for foreign **e-commerce platforms** (marketplaces, intermediaries).
- A single-vendor subscription app selling its own service is probably not a "platform" ⚖️.

### Cited Findings
**Decree 147/2024 (internet services)**
- Issued 9 Nov 2024, in force 25 Dec 2024, replacing Decree 72/2013.
- Cross-border public-information providers, including offshore social networks, are "regulated" if they (a) lease data-centre space in Vietnam or (b) receive ≥100,000 monthly visits from Vietnam for 6 consecutive months.
- They must notify contact details within 60 days of meeting a threshold.
- Social networks must authenticate accounts via a Vietnamese mobile number or ID, and must file annual and ad-hoc reports.
- Non-compliance can lead to blocking.

  — [KPMG Vietnam](https://kpmg.com/vn/en/insights/2025/02/understanding-vietnam-new-internet-regulations.html); [Baker McKenzie](https://insightplus.bakermckenzie.com/bm/data-technology/vietnam-decree-no-1472024-to-replace-decree-no-72); [Tilleke](https://www.tilleke.com/insights/vietnam-issues-new-decree-governing-internet-services-and-online-information/)

**E-commerce Law 122/2025 + Decree 248/2026**
- Law 122/2025/QH15 took effect 1 Jul 2026. Decree 248/2026/ND-CP is dated 30 Jun 2026, and its Art. 27 covers foreign e-commerce platforms.
- Foreign platforms must register with MOIT and meet local-presence rules.
- Sources differ on what local presence means. Some say a legal entity is required for intermediary, social-commerce and integrated-ordering platforms. Others say a local legal representative is enough.
- There is a transition period from 1 Jul 2026 to 30 Jun 2027.

  — [Baker McKenzie](https://www.bakermckenzie.com/en/insights/vietnam-electronic-commerce-law-targeting-cross-border-platforms); [Duane Morris](https://blogs.duanemorris.com/vietnam/2026/01/16/vietnam-new-law-on-e-commerce-what-you-must-know/); [LuatVietnam Decree 248](https://english.luatvietnam.vn/decree-no-248-2026-nd-cp-dated-june-30-2026-of-the-government-detailing-a-number-of-articles-of-the-law-on-e-commerce-439480-doc1.html)

**Cybersecurity Law (from section 2)**
- Law 116/2025 requires a branch or representative office for foreign providers in scope, subject to implementing regulations — [Allen & Gledhill](https://www.allenandgledhill.com/perspectives/publications/bulletins-vietnam/2026/vietnam-s-new-cybersecurity-law-to-come-into-effect-1-july-2026/)

### Inferences
**Phase 1 (pilot, under 100k monthly VN visits)**
- No entity or licence appears strictly required.
- The PDPL cross-border dossier is the one clear filing.

**Keep File Lưu outside "social network" and "public information" definitions**
- Keep sharing **private**: link to a specific person, no public feed, no public profiles, no comments from strangers.
- Avoid "public" sharing features.

**E-commerce scope**
- Selling only through Apple/Google in-app purchase, or via the app's own web checkout of its own service, is a first-party sale rather than an intermediary platform ⚖️.
- A sales **website** in Vietnamese might historically have needed notification on online.gov.vn under Decree 52/2013 and Decree 85/2021. I did not verify how this works under the new Decree 248 for an offshore seller.

### Gaps
- I did not verify the exact Decree 248/2026 definition of "e-commerce platform", or whether an offshore single-vendor sales website must notify MOIT.
- I did not check Decree 147 for "private messaging/storage" carve-outs.
- I did not check whether the Ministry of Information and Communications (now merged into the Ministry of Science and Technology) or the ABEI is the current competent authority. Sources name the regulator inconsistently.

---

## 4. Tax on foreign digital-service sales to Vietnamese individuals

### Takeaway
A foreign supplier without a permanent establishment that sells digital services to Vietnamese individuals owes **VAT 10%** (raised from 5% by Law 48/2024, effective 1 Jul 2025) and **CIT 5% deemed** on gross revenue. It can register itself on the General Department of Taxation (GDT) foreign-supplier portal.

Decree 252/2026 (in force 1 Jul 2026) says a supplier **need not register if all its Vietnamese revenue is already withheld** by a platform with ordering and payment functions. I found no source confirming whether Apple or Google withhold Vietnamese VAT/CIT on developers' in-app sales ⚖️.

### Cited Findings
**Circular 80/2021**
- Circular 80/2021/TT-BTC was issued 29 Sep 2021 and took effect 1 Jan 2022.
- Overseas suppliers without a PE selling e-commerce or digital services to Vietnamese buyers can register a tax code and declare tax online.
- If a supplier does not register, banks and payment intermediaries withhold VAT and CIT monthly on B2C payments.
- VAT and CIT are deemed percentages of gross revenue.

  — [PwC Vietnam](https://www.pwc.com/vn/en/publications/2021/211013-pwc-vietnam-newsbrief-circular-80.pdf); [EY](https://taxnews.ey.com/news/2021-1980-vietnam-releases-a-circular-on-digital-tax); [KPMG](https://assets.kpmg.com/content/dam/kpmg/vn/pdf/tax-alert/2021/10/TA-Circular-80-guiding-E-commerce-Taxation-EN.pdf)

**Rates**
- Under VAT Law 48/2024/QH15 (from 1 Jul 2025), VAT on services from foreign suppliers without a PE is 10%. CIT stays at 5% — [TikTok Ads tax help (citing Law 48/2024)](https://ads.tiktok.com/resources/help/article/vietnam-vat-cit); [vatcalc](https://www.vatcalc.com/vietnam/vietnam-hikes-vat-on-non-resident-e-commerce/)
- Older sources say 5% VAT, which is outdated — [Fonoa](https://www.fonoa.com/digital-services-guides/vietnam)
- The new CIT law (from 1 Oct 2025) formally brings foreign digital-platform suppliers into its scope — [PwC tax summaries](https://taxsummaries.pwc.com/vietnam/Corporate)

**Decree 252/2026**
- Decree 252/2026/ND-CP was issued 30 Jun 2026, took effect 1 Jul 2026, and replaced Decree 117/2025.
- Platforms with online ordering and payment functions must withhold VAT and CIT per transaction. In that case "the foreign supplier is not required to separately declare and pay VAT and CIT in Vietnam" for those transactions.
- A supplier "does not need to complete tax registration where all of its revenue generated in Vietnam is already subject to tax withholding".

  — [Vietnam Briefing](https://www.vietnam-briefing.com/news/vietnams-tax-withholding-framework-for-foreign-e-commerce-platforms.html/)
- **No revenue threshold** for foreign digital suppliers — [asiaref (search summary)](https://asiaref.dev/vn/vat-registration-threshold)

### Inferences
**Tax per subscription**
- On a 49,000 VND/month subscription, roughly 15% of gross (VAT 10% + CIT 5%) is owed to Vietnam, whoever remits it.
- This is on top of the app-store commission (typically 15% for small developers or subscriptions after year 1; check Apple/Google terms).

**Simplest path**
- Sell only via Apple/Google IAP. If the stores collect and remit Vietnamese taxes as the "platform", Decree 252 suggests no own registration is needed ⚖️.
- If you also sell directly via web (Stripe, MoMo, VNPay, ZaloPay), you probably must register on the GDT portal yourself. Otherwise Vietnamese banks or payment intermediaries may withhold.

**US tax**
- The US–Vietnam tax treaty was signed in 2015 but is not in force (my understanding — unverified here). So there may be no foreign tax credit treaty relief beyond the US domestic credit ⚖️ (check with a US CPA).

### Gaps
- I found no source confirming that Apple App Store or Google Play withhold and remit Vietnamese VAT/CIT for third-party developers. Check the Vietnam rows in Apple's "Tax and price updates" and Google Play's "Merchant of record / tax" pages.
- I could not access the exact name and URL of the current GDT foreign-supplier portal under Decree 252. It was historically etaxvn.gdt.gov.vn.
- A Vietnamese entity, if created, would face different rules (household-business presumptive tax, or 20% CIT for a company with SME incentives). I did not research these.

---

## 5. Options and costs for a Vietnamese entity (if/when needed)

### Takeaway
A 100%-foreign-owned company for software or app services is generally permitted. It takes about **2–4 months** in practice, or roughly 3–4 weeks of statutory processing time when documents are ready (IRC about 15 days, ERC 5–7 days, tax 2–4 days). Government fees are about **USD 300–500**. Advisers recommend about **USD 100,000** of capital, but this is a recommendation, not a statutory minimum.

I found no reliable 2026 figures for household-business (hộ kinh doanh) registration. A household business must be owned by a Vietnamese individual, so a foreign LLC cannot own one.

### Cited Findings
- Government fees for a 2026 FDI company are about USD 300–500. Recommended capital is at least USD 100,000 (not a statutory minimum). Total cost varies by sector and scale — [Viet An Law](https://vietanlaw.com/company-formation-in-vietnam/)
- A 100% foreign-owned enterprise takes about 2–4 months — [Vietnam Briefing](https://www.vietnam-briefing.com/doing-business-guide/vietnam/company-establishment)
- Statutory steps: IRC about 15 days, ERC 5–7 days, tax registration 2–4 days — [Viet Ton Kin Consulting](https://viettonkinconsulting.com/fdi-and-investment/company-formation-in-vietnam/)
- Software development is generally outside the negative investment list, so full foreign ownership is usually allowed — [search summary (Maison Office)](https://maisonoffice.vn/en/legal/how-to-set-up-an-fdi-company-in-vietnam)
- Business households, micro enterprises and small enterprises/startups get PDPL relief (DPO + DPIA), unless they process sensitive data or 100k+ data subjects — [Frasers Law](https://www.frasersvn.com/api/uploads/Legal_update_EN_The_Next_Chapter_in_Data_Protection_January_2026_00274356x_B66_F8_c42ac8f381.PDF)

### Inferences
There are three realistic structures:
- **(a) Stay offshore (Wyoming LLC).** Cheapest. Do the PDPL cross-border dossier, handle tax via the app stores or GDT registration, and keep Zalo support from abroad.
- **(b) A Vietnamese individual (e.g., a family member) registers a household business.** It can handle local support, marketing and payments. Cheap and quick, but limited liability protection is absent, and the role must be contractually clear (e.g., a reseller or service agreement). Household businesses get full PDPL DPO/DPIA exemption, unless they process sensitive data.
- **(c) Foreign-invested single-member LLC.** Needed if the Cybersecurity Law representative-office duty, the E-commerce Law local-presence duty or scale (>100k users) bites. Budget about USD 300–500 in government fees plus typically several thousand USD in service-provider fees, plus an accountant and a lease. Service fees were not verified in this research.

### Gaps
- I found no verified 2026 fees or timelines for household-business registration, or for a Vietnamese-citizen-owned single-member LLC.
- I found no verified service-provider fee ranges for FDI setup, or annual accounting and audit costs.
- The minimum capital the licensing authority expects for an IT/software FDI is not verified. It is practice-based, not law.

---

## 6. Health-related claims and marketing to people with schizophrenia or memory loss

### Takeaway
Vietnam's medical-device rule (Decree 98/2021, with later amendments) defines medical devices to include **software** that meets medical-purpose criteria, and classes them A–D. Class A/B need notification to the provincial health department; Class C/D need Ministry of Health registration. To stay outside this regime, File Lưu should not claim to diagnose, treat, monitor or mitigate schizophrenia, dementia or any disease.

### Cited Findings
**Decree 98/2021 (medical devices)**
- Defines medical devices to include "software" meeting certain requirements.
- The organisation registering or declaring the device is responsible for classification.
- Class A/B need notification to the local Department of Health; Class C/D need registration with the Ministry of Health.

  — [Tilleke & Gibbins](https://www.tilleke.com/insights/new-regulations-on-medical-device-management-in-vietnam/); [Baker McKenzie](https://insightplus.bakermckenzie.com/bm/healthcare-life-sciences/vietnam-new-decree-on-management-of-medical-devices); [LuatVietnam Decree 98](https://english.luatvietnam.vn/decree-no-98-2021-nd-cp-dated-november-08-2021-of-the-government-on-the-management-of-medical-devices-212320-Doc1.html)
- Medical-device advertising requires prior public declaration of the advertising content on the Medical Device Management Portal — [Tilleke](https://www.tilleke.com/insights/new-regulations-on-medical-device-management-in-vietnam/)

### Inferences
**Avoid** wording like:
- "điều trị" (treat)
- "hỗ trợ điều trị tâm thần phân liệt" (supports schizophrenia treatment)
- "cải thiện trí nhớ" (improves memory, as a clinical claim)
- "phát hiện sa sút trí tuệ" (detects dementia)
- "dành cho bệnh nhân" (for patients)
- symptom tracking or medication reminders framed as therapy

**Safer framing:**
- "sổ ghi nhớ" (memory notebook), "nhật ký giọng nói" (voice diary), "lưu giữ kỷ niệm" (keeping memories), "giúp bạn nhớ nơi để đồ" (helps you remember where you put things)
- aimed at "người lớn tuổi, người hay quên, gia đình" (older people, forgetful people, families)

This also avoids flagging every user as a health-data subject under the PDPL (section 1).

**Other**
- Testimonials implying clinical benefit and partnerships with psychiatric hospitals need lawyer review ⚖️.
- The 2012 Advertising Law (and its 2025 amendments, if any) may also restrict health claims. This is not researched here.

### Gaps
- I did not find a source on the specific Vietnamese advertising-law prohibitions on health or treatment claims for non-medical apps.
- I did not check whether Decree 98 was amended or replaced in 2025–2026 (e.g., by a new medical-device decree), or the current status of standalone-software classification.

---

## Practical compliance checklist (synthesised from the findings above; ⚖️ = have a Vietnamese lawyer confirm)

**Before launch**
1. Write a Vietnamese privacy notice and consent screen meeting Decree 356 Art. 6 (app-based consent is allowed). It should state:
   - purposes;
   - data types;
   - the overseas storage location (Google/US);
   - third-party AI transcription;
   - retention;
   - user rights and contact (Zalo or email).

   Add a sensitive-data notice if health content is foreseeable, and a guardian/caregiver consent path ⚖️.
2. Position the app as a general diary/memory notebook, not a medical tool (avoids Decree 98 and reduces the sensitive-data trigger) ⚖️.
3. Prepare a **cross-border transfer impact assessment dossier (Form 01a/01b)** and file it with the MPS data-protection agency within 60 days of the first transfer. Update it every 6 months when changes occur.
4. Decide whether a **DPIA (Form 02a/02b, 60 days)** and DPO are needed. They are needed if you process sensitive (health) data, or once cumulative users reach 100k. Otherwise a qualifying small business or startup may be exempt until 31 Dec 2030 ⚖️ (eligibility of a foreign LLC is unverified).
5. Set up a data-subject-request process: 2-working-day acknowledgement; 10/15/20-day fulfilment windows; in-app "delete my data".
6. Set up a breach-response plan. The reported 72-hour notification is unverified.

**Payments / tax**

7. Prefer Apple/Google IAP and confirm whether they remit Vietnamese VAT 10% + CIT 5%. If selling direct, register on the GDT foreign-supplier portal ⚖️.

**Watch thresholds**

8. If you reach **≥100k monthly VN visits for 6 months**, check Decree 147 obligations. Keep sharing private to avoid social-network status.
9. If you reach **≥100k data subjects**, the small-business PDPL exemption is lost.
10. Watch for an MPS order or the 2026 Cybersecurity-Law implementing decrees that would require local storage or a representative office.
11. If you add a marketplace or third-party sellers, the E-commerce Law 122/2025 MOIT registration and local-presence rules apply.

**Indicative costs found**
- FDI company: government fees about USD 300–500, 2–4 months.
- PDPL fines: up to VND 70–100 million per consent or DPIA violation, and up to 5% of revenue or VND 3 billion for cross-border violations.
- Dossier preparation and DPO-service fees: not found (gap).
