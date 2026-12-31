# Name, domain and trademark check: "File Lưu" / fileluu.com (as of 2026-12-30)

## 1. Is fileluu.com, and the related domains, available?

### Takeaway
On 2026-12-30, Verisign's RDAP said fileluu.com, file-luu.com and fileluu.net are **not registered**. Google Registry's RDAP said the same for fileluu.app. fileluu.vn has no DNS entries, but the VNNIC WHOIS timed out, so its status is not confirmed. Among the Vietnamese-flavoured alternatives, luuky.com is taken and hoiky.com is parked for sale. nholuu.com, luunho.com, sotaynho.com, sotayky.com, nhatkyluu.com and kyucluu.com were all unregistered.

### Cited Findings
- I queried RDAP live with `curl https://rdap.verisign.com/com/v1/domain/<name>` (and `/net/v1/`). An HTTP 404 means the registry has no record, so the name is unregistered:
  - fileluu.com: **404, not registered**. Port 80 had no website either, and `dig fileluu.com` returned no A record. — [Verisign RDAP](https://rdap.verisign.com/com/v1/domain/fileluu.com)
  - file-luu.com: 404, not registered — [Verisign RDAP](https://rdap.verisign.com/com/v1/domain/file-luu.com)
  - fileluu.net: 404, not registered — [Verisign RDAP](https://rdap.verisign.com/net/v1/domain/fileluu.net)
  - fileluu.app: 404 from Google Registry RDAP, not registered — [Google Registry RDAP](https://pubapi.registry.google/rdap/domain/fileluu.app)
  - nholuu.com, luunho.com, sotaynho.com, sotayky.com, nhatkyluu.com, kyucluu.com, luukyuc.com: all 404, not registered — Verisign RDAP (same URL pattern)
  - **luuky.com: registered** since 2020-06-10. It expires 2027-06-10 and uses share-dns.com nameservers. — [Verisign RDAP](https://rdap.verisign.com/com/v1/domain/luuky.com)
  - **hoiky.com: registered** since 2014-07-09 and points to HugeDomains "for sale" nameservers, so it is a parked domain that can be bought at aftermarket prices. ("Hồi Ký" is already the Vietnamese home-screen name of HistoryMemo.) — [Verisign RDAP](https://rdap.verisign.com/com/v1/domain/hoiky.com)
- .vn: `dig SOA/NS fileluu.vn`, `luuky.vn` and `nholuu.vn` returned nothing, while the .vn zone itself answered (SOA dns-master.vnnic.vn). That points to the names not being delegated. However, whois.vnnic.vn timed out, so registration is **not confirmed**. Check by hand at https://www.vnnic.vn/ (tra cứu tên miền) or a registrar such as https://tenten.vn/en/ten-mien/ten-mien-vn.
- Foreign companies can register .vn: ".vn domain names are open to both local and foreign registrants… No local presence is required". You need a signed registrant form (colour scan), a business certificate, and contacts with passport or ID numbers. Terms run 1–10 years. — [WebNIC .vn FAQ](https://faq.webnic.cc/kb/vn/)
- Since 3 May 2025, the state fees for .vn are set by Thông tư 10/2025/TT-BTC, and they apply to domestic and foreign organisations alike. Premium 1-character names cost up to 40 million VND a year. — [Thư Viện Pháp Luật](https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/phi-de-duy-tri-su-dung-ten-mien-quoc-gia-vn-len-den-40-trieu-tu-0352025-201773.html); [Thông tư 10/2025 PDF](https://pbgdpl.quangninh.gov.vn/wp-content/uploads/2025/05/2025_609-610_10-2025-TT-BTC.pdf)
- Registrar retail price example (Sapo, page undated): .vn costs 650,000 VND for a new registration and 470,000 VND a year to renew; .com.vn costs 530,000 VND new and 350,000 VND to renew. That is roughly US$25 and US$18. — [Sapo bảng giá](https://sapo.vn/bang-gia-dang-ky-ten-mien.html)
- New .vn extensions (.ad.vn, .on.vn, .ap.vn) have been on sale since 23 Nov 2026 under Thông tư 149/2026/TT-BTC. Free id.vn/biz.vn domains for eligible applicants run from 1 Jan 2027 to 31 Dec 2030. — [Báo Pháp Luật – Doanh nhân](https://doanhnhan.baophapluat.vn/ten-mien-vn-mien-phi-3-nam-mo-rong-co-hoi-hien-dien-so-cho-doanh-nghiep.html)

### Inferences
- fileluu.com, fileluu.net, file-luu.com and fileluu.app can all be registered today at normal prices. Expect about US$10–15 a year for .com/.net at mainstream registrars, and more for .app, which typically costs about US$15–20. These are general market prices that I did not check live.
- If the owner settles on the name, registering fileluu.com and fileluu.vn together is cheap: about US$40 for the first year.

### Gaps
- fileluu.vn could not be confirmed (VNNIC WHOIS timed out). Check it by hand.
- I found no current (2026) official VNNIC fee table for an ordinary second-level .vn name, so the Sapo figure is a retail price and undated.

## 2. Trademark conflicts (IP Vietnam, WIPO, USPTO)

### Takeaway
The main risk is **FILELU**, not "File Lưu" itself. FileLu, LLC (Florida) has a **registered US trademark FILELU in Class 42** for file-sharing and cloud-storage services, and it runs iOS and Android cloud-storage apps that already show up on Vietnamese app-store searches for "file luu". Typed without diacritics, "FILELUU" differs from "FILELU" by a single letter in a closely related field (storing files and recordings). That makes a likelihood-of-confusion objection or dispute realistic in the US, and possibly in Vietnam.

### Cited Findings
- FILELU, US serial no. **97323499**, filed 2022-03-22, Class 42. The aggregator lists the registration as **no. 7036482, registered 2023-04-25**, and says the mark was live as of a January 2026 update. The owner is FILELU, LLC, St. Petersburg, FL. The services cover "file sharing services, namely, providing a website featuring technology enabling users to upload and download electronic [files]". — [Justia – FILELU, LLC trademarks](https://trademarks.justia.com/owners/filelu-llc-5137175); [TrademarkDir – FILELU, LLC](https://trademarkdir.com/owner/filelu-llc). These are aggregators; confirm in USPTO TSDR: https://tsdr.uspto.gov/#caseNumber=97323499&caseType=SERIAL_NO&searchType=statusSearch
- FileLu runs the apps "FileLu - Cloud Storage Backup" and "FileLuSync - Auto File Backup" on the App Store. — [App Store – FileLu](https://apps.apple.com/us/app/filelu-cloud-storage-backup/id1662685931?l=vi); [App Store – FileLuSync](https://apps.apple.com/us/app/filelusync-auto-file-backup/id6742548051?l=vi); its website is [filelu.com](https://filelu.com/faq.html)
- A live Google Play search for "file luu" (hl=vi, gl=VN) returned **"FileLu - Cloud Storage Backup"** next to Dropbox, FileCloud, "Quản lý tập tin" and "Trình quản lý tệp trên đám mây". — [Google Play search](https://play.google.com/store/search?q=file%20luu&c=apps&hl=vi&gl=VN)
- I found no Madrid/WIPO record for FILELU. The search returned only general WIPO pages. Madrid Monitor is the free tool for this. — [WIPO Madrid](https://www.wipo.int/madrid/en/how_to/file/)
- Vietnam has tightened trademark examination under the amended IP law (Law 131/2025, in force 1 April 2026) and Decree 100/2026. — [Baker McKenzie](https://www.bakermckenzie.com/en/insight/publications/2026/04/vietnam-tightens-trademark-practice-under-new-regulations); [Tilleke & Gibbins](https://www.tilleke.com/insights/key-changes-for-trademarks-under-vietnams-amended-ip-law)

### Inferences
- **Distinctiveness:** "File" is a generic English loanword that Vietnamese speakers use for a computer file, and "lưu" means save or store. Together, "File Lưu" literally means "save file" or "saved files". For goods and services in Classes 9 and 42 (software, data storage), the mark would very likely be treated as **descriptive**. Vietnam's IP Law excludes signs that describe the goods or services, so registering the word mark alone would be hard. Registration would probably need a stylised logo and a disclaimer of the words. I found no source quoting the exact article text, so confirm with a Vietnamese IP agent.
- **Conflict:** FILELU (US Reg. 7036482, Class 42) is a prior right in exactly the services class a memory/recording app would need. A US filing of FILELUU in Class 9 or 42 has a real chance of being refused under §2(d) likelihood of confusion, and FileLu, LLC could object to the domain or the app name. In Vietnam the risk depends on whether FileLu has filed there. I could not verify that.
- The "lưu" element, the Vietnamese tone mark and the memory/diary positioning do set "File Lưu" apart in meaning. But app stores, domains and most users will see the ASCII form "fileluu", which is very close to "filelu".

### Gaps
- I could not run **IP Vietnam WIPO Publish** (http://wipopublish.ipvietnam.gov.vn) or the **WIPO Global Brand Database** (https://branddb.wipo.int) directly, because both need JavaScript. Searches to run by hand: `FILELUU`, `FILE LUU`, `FILELU`, `LƯU`, `FILE` + Nice classes 9, 38, 42, 45, country VN.
- I could not run the **USPTO search** (https://tmsearch.uspto.gov) directly (it needs JavaScript). Run `FILELUU`, `FILE LUU`, `FILELU*` and `LUU` by hand. The FILELU record above comes from aggregators.
- I did not check Madrid Monitor (https://www3.wipo.int/madrid/monitor) for whether FILELU has an international registration covering Vietnam.

## 3. How "File Lưu" reads to Vietnamese speakers and app-store collisions

### Takeaway
"File Lưu" reads like a **file-storage utility** ("lưu file" means "save the file"), not like a memory, diary or life-story app. App-store searches for the term are full of file managers and cloud drives, so a memory app with this name would be hard to find. The word order is also unusual: natural Vietnamese is "lưu file", so "File Lưu" sounds like a translated product name.

### Cited Findings
- A general web search for "File Lưu" app returned only generic "lưu tệp / lưu file" (save a file) developer pages and file-manager apps. No app is called exactly "File Lưu". — [web.dev "Cách lưu tệp"](https://web.dev/patterns/files/save-a-file?hl=vi); [X File Manager (App Store VN)](https://apps.apple.com/vn/app/x-file-manager/id1450712034?l=vi)
- The live iTunes Search API for the VN store with the term "file luu" returned only file and storage utilities: iRAR, Documents/File Manager, **"AdaFile – Lưu trữ tệp"** (a Vietnamese company, ADA Technology), MEGA, Dropbox, Google Drive, Proton Drive and Google Photos. — [iTunes Search API](https://itunes.apple.com/search?term=file+luu&country=vn&entity=software&limit=15)
- The term "fileluu" returned **0 results** on the VN App Store, so the exact ASCII name is unused there. — [iTunes Search API](https://itunes.apple.com/search?term=fileluu&country=vn&entity=software)
- "nhật ký giọng nói" (voice diary) on the VN App Store brings up English voice-journal apps (Voice Journal, CircleNote, Talkivo, Glimpse) and one Vietnamese diary app, "Mama ơi – Nhật ký em bé". That suggests little Vietnamese-language competition in voice diaries. — [iTunes Search API](https://itunes.apple.com/search?term=nh%E1%BA%ADt+k%C3%BD+gi%E1%BB%8Dng+n%C3%B3i&country=vn&entity=software&limit=10)

### Inferences
- Older users would type "file luu" or "fileluu" without diacritics. That lands them on FileLu and Dropbox-style results, which is a findability problem for word-of-mouth growth.
- Words like "nhớ" (remember), "ký ức" (memory), "nhật ký" (diary), "hồi ký" (memoir) and "sổ tay" (notebook) say what the app does. "File" carries a technical, office-work meaning that may put off older and less tech-savvy users. This is an inference; I did not test it with users.

### Gaps
- No user testing or survey data on how Vietnamese seniors perceive the name.

## 4. Cost and process to file a trademark (Vietnam and US)

### Takeaway
**Vietnam:** state fees for one class (up to 6 items) are about **1,000,000 VND at filing plus 360,000 VND at grant, roughly US$55 in total**, plus 730,000 VND for each extra class. A 50% cut on the filing and grant fees **ends 31 Dec 2026**, so full rates apply from 1 Jan 2027. A foreign applicant with no Vietnamese presence must file through a licensed IP agent, whose fee usually far exceeds the state fees. Examination after the 2026 reform is estimated at 4–9 months; the historical figure is 12–24 months.
**US:** the USPTO base application fee is **$350 per class** (since 18 Jan 2025), with surcharges for incomplete applications or free-form ID text.

### Cited Findings
- Vietnam state fees under Thông tư 263/2016/TT-BTC, for one class with up to 6 goods/services: filing fee 150,000 + publication 120,000 + search 180,000/class + examination 550,000/class = **1,000,000 VND**. Each item from the 7th onward costs +150,000 VND. Grant: certificate 120,000 + registration 120,000 + publication 120,000 = **360,000 VND**, plus 100,000 for each extra class. Each extra class adds 730,000 VND at filing. Two classes cost 1,730,000 at filing and 2,190,000 in total if granted. — [Luật Việt An – chi phí đăng ký nhãn hiệu 2027](https://luatvietan.vn/chi-phi-dang-ky-nhan-hieu-2027.html)
- Thông tư 64/2025/TT-BTC halves the filing fee (75,000) and grant fee (60,000, or 50,000 per extra class) **until 31/12/2026**. Thông tư 29/2026/TT-BTC waives the filing and grant fees for filings made through VNeID until 31/12/2026. Neither reduction covers the search, examination, publication or registration fees. — [Luật Việt An](https://luatvietan.vn/chi-phi-dang-ky-nhan-hieu-2027.html)
- Fee figures from law-firm summaries differ slightly from each other (for example, 1,225,000 against 1,285,000 VND for a basic one-class filing). — [Luật Minh Khuê](https://luatminhkhue.vn/chi-phi-dang-ky-nhan-hieu.aspx); [Luật Việt An lệ phí](https://luatvietan.vn/le-phi-dang-ky-nhan-hieu.html)
- Timeline: Law 131/2025 (in force 1 April 2026) reportedly cut substantive examination to about 4–9 months, down from 9–18, with formality review taking 2–4 weeks. Applicants without a business presence in Vietnam must use a licensed IP representative. — [Global Law Experts 2026 guide](https://globallawexperts.com/how-to-register-a-trademark-in-vietnam-2026-fast-track-steps-timelines-costs-checklist/). Tilleke notes the historical backlog often ran **18–24+ months**. — [Tilleke & Gibbins](https://www.tilleke.com/insights/vietnams-trademark-landscape-gets-a-modern-overhaul/8/)
- Fast-track examination under Decree 100/2026 is available only in limited circumstances and must be requested at filing. — [Baker McKenzie](https://www.bakermckenzie.com/en/insights/vietnam-tightens-trademark-practice-under-new-regulations)
- USPTO: since 18 Jan 2025, a single **base application fee of $350 per class** replaces TEAS Plus and Standard. There is a $100/class surcharge for insufficient information and a $200/class surcharge for free-form identification text. Madrid §66(a) designations of the US cost $600/class. — [USPTO summary of 2025 fee changes](https://www.uspto.gov/trademarks/fees-payment-information/summary-2025-trademark-fee-changes); [Fish & Richardson](https://www.fr.com/news-insights/articles/new-uspto-trademark-fees-go-into-effect-january-18-2025/)
- Madrid route: you need a basic national application or registration first, such as a US application, and can then designate Vietnam through WIPO. — [WIPO Madrid – how to file](https://www.wipo.int/madrid/en/how_to/file/)

### Inferences
- For a US LLC, the cheapest route to protection in both countries is a US application (2 classes, $700) followed by a Madrid designation of Vietnam. Alternatively, file directly in Vietnam through an agent.
- Filing in Vietnam before 31 Dec 2026 would save only about 135,000 VND, which is negligible. There is no reason to rush on fees.
- Likely classes: 9 (downloadable app), 42 (SaaS and cloud storage of recordings), and optionally 45 or 38.

### Gaps
- I could not open the official text of Thông tư 263/2016 or 64/2025. All fee figures come from law-firm summaries.
- No verified IP-agent fee quotes for Vietnam. Typical agent fees are unconfirmed.
- No verified WIPO Madrid individual fee for designating Vietnam. Check with the WIPO fee calculator: https://madrid.wipo.int/feecalcapp/

## 5. Recommendation: keep, tweak or replace?

### Takeaway
I would **not** use "File Lưu" / fileluu.com as the main consumer brand. There are three reasons: (1) it nearly matches the registered US mark FILELU (Class 42, cloud storage) and that company's app, which already ranks for "file luu" on Vietnamese Google Play; (2) it is descriptive in Vietnamese, so it would be hard to register; (3) it signals "file utility" rather than memory or diary. A cheap hedge is to register fileluu.com anyway and redirect it, but build the brand on a distinctive Vietnamese name.

### Cited Findings
- FILELU conflict and app-store collision — see sections 2–3 ([Justia](https://trademarks.justia.com/owners/filelu-llc-5137175); [Google Play search](https://play.google.com/store/search?q=file%20luu&c=apps&hl=vi&gl=VN))
- .com status of the alternatives (Verisign RDAP, 2026-12-30): **nholuu.com: free**, **luunho.com: free**, **sotaynho.com: free**, **nhatkyluu.com: free**, sotayky.com: free, kyucluu.com: free; **luuky.com: taken**, **hoiky.com: parked for sale (HugeDomains)** — [Verisign RDAP](https://rdap.verisign.com/com/v1/domain/nholuu.com)

### Inferences
Alternatives. Trademark clearance for these is **not done**; run the same IP Vietnam, WIPO and USPTO searches by hand before choosing:
1. **Nhớ Lưu**, nholuu.com (free): "remember and keep". Easy to say, clearly about memory, still contains "lưu", and has no "file" utility meaning. Typed without diacritics it is "nho luu", which can also read as "nhỏ lưu" ("small save"), a minor ambiguity.
2. **Sổ Tay Nhớ**, sotaynho.com (free): "memory notebook". Familiar and warm for older users, and matches the "where did I put the red book or the jewellery" use case. It is longer, and the descriptive words "sổ tay" may also be hard to register alone.
3. **Nhật Ký Lưu**, nhatkyluu.com (free): "kept diary". Clearly describes the diary feature, but it is also descriptive.
- Keep the sister-brand link: the HistoryMemo VI home-screen name is already "Hồi Ký", and hoiky.com is buyable on the aftermarket (price unknown). "HistoryMemo – Hồi Ký" could serve as the umbrella brand, with the memory app as a sub-brand.
- If the owner still wants File Lưu: register fileluu.com and fileluu.vn, always show the name with the diacritic, file a stylised logo mark, and get a clearance opinion on FILELU before launch.

### Gaps
- Trademark searches for the alternative names were not done.
- The HugeDomains asking price for hoiky.com was not checked (https://www.hugedomains.com/domain_profile.cfm?d=hoiky.com).
