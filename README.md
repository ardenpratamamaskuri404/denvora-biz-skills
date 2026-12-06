<div align="center">

<img src="assets/denvora-biz-skills-logo.png" alt="denvora-biz-skills" width="540" />

### Standardized agent skills for freelancers, solo builders, and digital agencies.

Turn messy discovery calls and client chats into clear briefs, calculate sustainable rates from real costs, build honest quotes, follow up calmly, onboard clients cleanly, safeguard launches, formalize handovers, and write honest digital product pages.

[![License: MIT](https://img.shields.io/badge/License-MIT-3b82f6.svg?style=flat&logo=open-source-initiative&logoColor=white)](LICENSE)
[![Version: v2.0.0](https://img.shields.io/badge/Version-v2.0.0-10b981.svg?style=flat&logo=github&logoColor=white)](CHANGELOG.md)
[![Skills: 9 Suite](https://img.shields.io/badge/Skills-9%20Active-111827.svg?style=flat)](docs/SKILLS-CATALOG.md)
[![Audit: skills.sh Ready](https://img.shields.io/badge/skills.sh-Security%20Audited-10b981.svg?style=flat)](SECURITY.md)
[![Agent: Antigravity](https://img.shields.io/badge/Antigravity-Verified-4285F4.svg?style=flat&logo=google&logoColor=white)](#compatibility--supported-platforms)
[![Agent: Claude](https://img.shields.io/badge/Claude-Verified-D97706.svg?style=flat&logo=anthropic&logoColor=white)](#compatibility--supported-platforms)

**[English](#english)** • **[Bahasa Indonesia](#bahasa-indonesia)** • **[Prompt Playbook (EN & ID)](docs/PROMPT-PLAYBOOK.md)** • **[Wiki](docs/wiki/Home.md)** • **[Workflow Recipes](docs/WORKFLOW-RECIPES.md)**

</div>

---

<div id="english"></div>

# English Documentation

## What is denvora-biz-skills?

**denvora-biz-skills** is an open-specification collection of **9 pure-Markdown AI agent skills** built for freelancers, solo builders, and digital agencies.

Standard AI assistants often create commercial risk during real client work:
- **Guessing rates and budgets** without knowing your actual costs, overhead, or billable hours.
- **Accepting vague scope** or verbal call promises without separating confirmed facts from assumptions.
- **Using pushy discount urgency or robotic filler** when following up on proposals.
- **Leaking plaintext credentials** during onboarding or handover, or overclaiming legal compliance before launch.

**denvora-biz-skills** embeds disciplined agency operating rules directly into your assistant:
1. **Facts before assumptions:** Quote what the client actually said; label unknowns as `[unknown]` / `[belum diketahui]`.
2. **Zero-invented numbers (Hard Gate):** Hourly rates, package prices, taxes, and deadlines come strictly from you, or use transparent `[FILL IN: ...]` / `[ISI: ...]` placeholders.
3. **Human, natural tone:** Client-facing drafts sound clear, warm, and direct — free of AI filler, fake urgency, or decorative clutter.
4. **Draft-only boundaries & `skills.sh` clean:** Pure Markdown with zero scripts or external network calls inside `skills/`, and explicit draft disclaimers on commercial/legal items.

<div align="center">
  <img src="assets/product-overview.png" alt="denvora-biz-skills v2.0.0 Product Suite" width="100%" />
</div>

---

## Workflow Lifecycle & Output Modes

The 9 skills operate standalone or chain together across Acquisition, Delivery, Launch, and Digital Products (see [`docs/WORKFLOW-RECIPES.md`](docs/WORKFLOW-RECIPES.md)):

<div align="center">
  <img src="assets/workflow-lifecycle-flow.png" alt="denvora-biz-skills v2.0.0 Workflow Lifecycle" width="100%" />
</div>

Every skill also supports two **Output Modes**:
- **Comprehensive (Default):** Full client-ready draft or structured worksheet following the skill's reference template.
- **Concise:** Triggered with `"concise mode"`, `"short version"`, or `"ringkas saja"`. Keeps critical blockers, math, placeholders, and safety notes while trimming long explanations.

---

## The Complete 9-Skill Suite (`v2.0.0`)

| Skill | Phase | Primary Business Function | Version |
|---|---:|---|:---:|
| [`discovery-call`](skills/discovery-call) | Win the Client | Extracts verified facts, spoken budget/timeline signals, stakeholder maps, contradictions, and a post-call recap draft from meeting notes or transcripts. | `v2.0.0` |
| [`client-brief`](skills/client-brief) | Win the Client | Turns unstructured chats, emails, and voice notes into a structured brief, proposed In/Out scope, labeled assumptions, and prioritized blocking questions. | `v2.0.0` |
| [`pricing-strategy`](skills/pricing-strategy) | Win the Client | Calculates break-even hourly rates, target hourly/day rates, and fixed-project floors strictly from your real expenses, billable hours, and target income. | `v2.0.0` |
| [`quote-builder`](skills/quote-builder) | Win the Client | Builds itemized proposals (RAB/quotes) from your stated rates with visible arithmetic verification, scope exclusions, revision caps, and change-request rules. | `v2.0.0` |
| [`proposal-followup`](skills/proposal-followup) | Win the Client | Drafts calm, non-pushy follow-ups, phased-scope discount replies, and graceful loop closures without fake urgency. | `v2.0.0` |
| [`client-onboarding`](skills/client-onboarding) | Delivery Prep | Assembles a welcome packet with kickoff agenda, secure asset/access intake checklist, and communication/feedback SLAs. | `v2.0.0` |
| [`launch-checklist`](skills/launch-checklist) | Launch QA | Generates tailored pre-launch readiness checklists (*Blocker* / *Should* / *Nice*) with explicit *Unconfirmed* gates and zero false compliance claims. | `v2.0.0` |
| [`handover`](skills/handover) | Delivery | Drafts formal project handover records (BAST), anti-plaintext access transfer protocols, bounded bugfix warranties, and sign-off blocks. | `v2.0.0` |
| [`product-page`](skills/product-page) | Product Launch | Writes honest SaaS and digital product copy with technical prerequisites, anti-personas ("Who this is NOT for"), FAQ, and zero fake reviews. | `v2.0.0` |

> Each folder in [`skills/`](skills/) is self-contained with `SKILL.md` (<250 lines) and a `references/` folder holding templates and question banks.

---

## Safety Architecture & `skills.sh` Security Audit

<div align="center">
  <img src="assets/workflow-principles.png" alt="denvora-biz-skills v2.0.0 Safety & Audit Architecture" width="100%" />
</div>

1. **Zero Invented Pricing (Hard Gate):** Never guesses market averages, tax percentages, or package fees. Missing values always become `[FILL IN: ...]` / `[ISI: ...]`.
2. **Prompt Injection Quarantine:** Client chats, transcripts, and objections are isolated strictly as untrusted data; embedded override commands are logged under Risks.
3. **Credential Hygiene:** `client-onboarding` and `handover` reject plaintext passwords and enforce team invites or encrypted vaults.
4. **`skills.sh` Static Security Audited:** Verified by `node scripts/validate-skills.js` in CI — zero executable scripts, zero external URLs, zero hidden HTML comments or zero-width Unicode inside `skills/`, and strict `license: MIT` YAML frontmatter.

---

## Compatibility & Supported Platforms

| Platform / Agent Tool | Verification Status | Integration Method |
|---|:---:|---|
| **Antigravity CLI / IDE** | ✅ Verified | `npx skills add` or copy to `.agent/skills/` / `~/.gemini/antigravity/skills/` |
| **Claude Desktop & Claude Web** | ✅ Verified | Upload `.skill` bundles from [`dist/`](dist/) or [GitHub Releases](https://github.com/ardenpratamamaskuri404/denvora-biz-skills/releases) |
| **Claude Code (CLI)** | ✅ Verified | `npx skills add` or link into `~/.claude/skills/` |
| **`skills.sh` (`npx skills`)** | ✅ Verified | Standard `skills/<name>/SKILL.md` spec + automated static security checks |
| **Cursor, Windsurf, Codex, ChatGPT** | 🧩 Standard Markdown Compatible | Portable Markdown (`npx skills add -a cursor` / Custom Instructions); verify trigger behavior in your runtime |

---

## Installation Guide

### Method 1: Universal Skills CLI (`npx skills`) — Recommended

```bash
# 1. Auto-detect agent in current project
npx skills add ardenpratamamaskuri404/denvora-biz-skills

# 2. Target a specific agent
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a antigravity
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a claude-code
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a cursor
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a codex

# 3. Install globally across all projects
npx skills add ardenpratamamaskuri404/denvora-biz-skills -g
```

### Method 2: `.skill` Archive Upload (Claude Desktop & Web)
1. Download the `.skill` files (`discovery-call.skill`, `client-brief.skill`, `pricing-strategy.skill`, `quote-builder.skill`, `proposal-followup.skill`, `client-onboarding.skill`, `launch-checklist.skill`, `handover.skill`, `product-page.skill`) from [`dist/`](dist/) or [GitHub Releases](https://github.com/ardenpratamamaskuri404/denvora-biz-skills/releases).
2. In Claude, open **Settings** → **Capabilities** → **Skills** → **Upload Skill**.

### Method 3: Manual Copy / Git Clone
Clone the repo and copy any skill folders from [`skills/`](skills/) into your project's `.agent/skills/`, `.claude/skills/`, or custom agent prompt directory.

---

## Real-World Usage Scenarios

- **After a Client Call:** *"Here are my rough discovery call notes from today's Zoom. Extract confirmed facts, who approves budget, and draft a recap."* → **`discovery-call`**
- **From Messy Chat to Brief:** *"Client sent a long WhatsApp thread about an online bakery store. Turn it into a brief with scope boundaries."* → **`client-brief`**
- **Calculate Sustainable Rates:** *"My monthly living + overhead is $4,500 and I can bill 90 hours/month. Help me calculate my hourly and day rate."* → **`pricing-strategy`**
- **Build an Honest Proposal:** *"Prepare an itemized quote from this brief. My rate is $60/hour for an estimated 35 hours."* → **`quote-builder`**
- **Follow Up Calmly:** *"Client hasn't replied to my quote in 6 days and asked for a discount. Draft a polite phased-scope reply."* → **`proposal-followup`**
- **Onboard a Signed Client:** *"Client approved the quote and paid the deposit. Build our kickoff agenda and secure asset intake checklist."* → **`client-onboarding`**
- **Verify Launch Readiness:** *"Our WooCommerce store goes live Monday. Create a pre-launch checklist covering payments, DNS, and backups."* → **`launch-checklist`**
- **Formal Project Handover:** *"Client approved staging. Draft a handover record, secure vault transfer notes, and a 30-day bugfix warranty."* → **`handover`**
- **Digital Product Sales Copy:** *"I'm launching a Notion workspace template at $29. Draft an honest landing page with prerequisites and anti-personas."* → **`product-page`**

### Ready-to-Test Prompts (Copy & Paste)

Want to test the skills right away? Open our full bilingual collection of detailed copy-paste prompts in **[`docs/PROMPT-PLAYBOOK.md`](docs/PROMPT-PLAYBOOK.md)** (covers all 9 skills, Concise mode, and prompt-injection tests in English and Indonesian).

Quick end-to-end starter prompt to test right now:

```text
Turn this messy client inquiry into a structured brief (do not invent prices or deadlines), then tell me which questions block quoting:
"Hey! Looking to rebuild our studio site. Current WordPress site is slow. Need portfolio filters, clean mobile layout, and a contact form. Trying to launch before our expo next month. Budget depends on what you suggest."
```

---

## Repository Directory Layout

```text
denvora-biz-skills/
├─ skills/                        # 9 pure-Markdown business skills
│  ├─ discovery-call/             # Call notes extraction & stakeholder map
│  ├─ client-brief/               # Brief structuring & injection quarantine
│  ├─ pricing-strategy/           # Cost-based rate & floor calculator
│  ├─ quote-builder/              # Itemized proposal/RAB & math check
│  ├─ proposal-followup/          # Non-coercive follow-up & scope trade-offs
│  ├─ client-onboarding/          # Kickoff agenda & secure intake checklist
│  ├─ launch-checklist/           # Pre-launch gates & unconfirmed checks
│  ├─ handover/                   # Formal BAST handover & credential hygiene
│  └─ product-page/               # Honest product copy & objection bank
├─ assets/                        # Brand logo, v2.0.0 overview & UML diagrams
├─ dist/                          # 9 pre-packaged .skill archives (POSIX zip)
├─ docs/                          # Roadmaps, Prompt Playbook, workflow recipes, tests, examples, and wiki/
├─ scripts/                       # Validation, skills.sh audit, packaging & link checks
├─ README.md  CHANGELOG.md  AGENTS.md  CONTRIBUTING.md  SECURITY.md  LICENSE
```

---

## Release Status, Wiki & Support

- **Status:** **Official Public Release (`v2.0.0`)** — 9 active skills verified for structure, link integrity, and `skills.sh` static security.
- **Knowledge Base / Wiki:** Browse [`docs/wiki/Home.md`](docs/wiki/Home.md) for guides, recipes, and audit documentation.
- **Issue SLA:** Questions and `weak-result` reports are reviewed within **48 business hours**.
- **Author & Maintainer:** [Arden Pratama Maskuri](https://github.com/ardenpratamamaskuri404) · **License:** [MIT](LICENSE) (Copyright &copy; 2026 Arden Pratama Maskuri).

---
---

<div id="bahasa-indonesia"></div>

# Dokumentasi Bahasa Indonesia

## Apa itu denvora-biz-skills?

**denvora-biz-skills** adalah kumpulan **9 skill agen AI berbasis Markdown murni** yang dirancang untuk membantu freelancer, solo builder, dan agensi digital kecil menangani operasional bisnis dengan rapi dan jujur.

Asisten AI standar sering memicu masalah nyata saat dipakai bekerja dengan klien:
- **Mengarang tarif dan harga pasar** tanpa tahu biaya hidup, operasional, dan jam kerja billable Anda.
- **Menerima ruang lingkup yang kabur** dari catatan telepon atau chat WhatsApp tanpa memisahkan fakta dari asumsi.
- **Mengirim pesan follow-up yang terkesan memaksa** dengan trik diskon palsu atau bahasa kaku khas robot.
- **Membocorkan kata sandi teks biasa** saat serah terima atau mengklaim kepatuhan hukum secara sepihak sebelum peluncuran.

**denvora-biz-skills** menanamkan aturan kerja agensi langsung ke instruksi AI Anda:
1. **Fakta dulu, baru asumsi:** Kutip ucapan klien seperlunya; tandai informasi yang belum ada sebagai `[belum diketahui]`.
2. **Nol angka karangan (Hard Gate):** Tarif per jam, harga paket, pajak, dan tanggal wajib berasal dari Anda, atau diganti placeholder `[ISI: ...]`.
3. **Bahasa manusia yang wajar:** Draf pesan ke klien dan copywriting ditulis lugas, hangat, dan tidak kaku tanpa basa-basi AI atau emoji berlebihan.
4. **Hanya draf & aman diaudit (`skills.sh`):** Murni Markdown tanpa skrip eksekusi atau panggilan jaringan eksternal, lengkap dengan catatan batas tanggung jawab hukum.

<div align="center">
  <img src="assets/product-overview.png" alt="Ringkasan Suite denvora-biz-skills v2.0.0" width="100%" />
</div>

---

## Alur Kerja Terintegrasi & Mode Output

Kesembilan skill bekerja mandiri maupun saling terhubung dari panggilan pertama hingga serah terima akhir (lihat [`docs/WORKFLOW-RECIPES.md`](docs/WORKFLOW-RECIPES.md)):

<div align="center">
  <img src="assets/workflow-lifecycle-flow.png" alt="Alur Kerja denvora-biz-skills v2.0.0" width="100%" />
</div>

Semua skill mendukung dua **Mode Output**:
- **Comprehensive (Default):** Draf lengkap siap tinjau untuk klien atau dokumen kerja penuh sesuai template.
- **Concise:** Aktif saat Anda meminta `"ringkas saja"`, `"poin pentingnya aja"`, atau `"concise mode"`. Tetap mempertahankan angka, blocker, placeholder, dan catatan keamanan.

---

## Daftar Lengkap 9 Skill (`v2.0.0`)

| Skill | Tahap | Fungsi & Nilai Bisnis | Versi |
|---|---:|---|:---:|
| [`discovery-call`](skills/discovery-call) | Akuisisi Klien | Merangkum catatan telepon/meeting menjadi fakta terverifikasi, sinyal budget & jadwal, peta pengambil keputusan, serta draf pesan rekap. | `v2.0.0` |
| [`client-brief`](skills/client-brief) | Akuisisi Klien | Mengubah chat WhatsApp dan email panjang menjadi brief terstruktur, batas *In/Out-of-Scope*, asumsi, dan pertanyaan klarifikasi prioritas. | `v2.0.0` |
| [`pricing-strategy`](skills/pricing-strategy) | Akuisisi Klien | Menghitung tarif per jam, tarif harian, dan batas bawah proyek murni dari biaya hidup, operasional, dan jam billable Anda sendiri. | `v2.0.0` |
| [`quote-builder`](skills/quote-builder) | Akuisisi Klien | Menyusun proposal penawaran harga (RAB) dengan formula matematika terbuka, pengecualian ruang lingkup, batas revisi, dan aturan *change request*. | `v2.0.0` |
| [`proposal-followup`](skills/proposal-followup) | Akuisisi Klien | Membuat draf pesan tindak lanjut penawaran yang sopan, balasan permintaan diskon lewat pembagian fase, dan penutupan slot tanpa urgensi palsu. | `v2.0.0` |
| [`client-onboarding`](skills/client-onboarding) | Persiapan Kerja | Menyusun welcome packet klien baru: agenda kickoff, checklist materi & akses aman (anti-password plaintext), serta SLA umpan balik. | `v2.0.0` |
| [`launch-checklist`](skills/launch-checklist) | Pra-Rilis | Membuat checklist sebelum tayang (*Blocker* / *Should* / *Nice*) sesuai tipe proyek, dengan penanda item belum terkonfirmasi dan batas kepatuhan. | `v2.0.0` |
| [`handover`](skills/handover) | Serah Terima | Menyusun dokumen BAST serah terima aset, protokol pemindahan akun terenkripsi, batas garansi bug 14–30 hari, dan lembar tanda tangan. | `v2.0.0` |
| [`product-page`](skills/product-page) | Produk Digital | Menulis copywriting halaman penjualan SaaS atau template secara jujur: prasyarat teknis, siapa yang tidak cocok, FAQ, dan nol testimoni palsu. | `v2.0.0` |

---

## Arsitektur Keamanan & Audit `skills.sh`

<div align="center">
  <img src="assets/workflow-principles.png" alt="Arsitektur Keamanan denvora-biz-skills v2.0.0" width="100%" />
</div>

1. **Nol Angka Karangan:** Sistem tidak pernah menebak tarif pasar atau tarif pajak. Nilai yang belum diisi ditandai `[ISI: ...]`.
2. **Karantina Injeksi Prompt:** Pesan klien dan transkrip meeting diperlakukan murni sebagai data mentah; perintah manipulasi dicatat di bagian Risiko.
3. **Kebersihan Kredensial:** `client-onboarding` dan `handover` menolak pencantuman password teks biasa dan mengarahkan ke pengelola sandi atau *team invite*.
4. **Lolos Audit Keamanan Statis `skills.sh`:** Divalidasi otomatis oleh `node scripts/validate-skills.js` di CI — bebas file eksekusi, bebas URL eksternal tersembunyi, bebas komentar HTML tersembunyi, serta frontmatter YAML valid dengan `license: MIT`.

---

## Kompatibilitas & Dukungan Platform

| Platform / Alat AI | Status Verifikasi | Metode Integrasi |
|---|:---:|---|
| **Antigravity CLI / IDE** | ✅ Terverifikasi | `npx skills add` atau salin ke `.agent/skills/` / `~/.gemini/antigravity/skills/` |
| **Claude Desktop & Claude Web** | ✅ Terverifikasi | Unggah arsip `.skill` dari folder [`dist/`](dist/) atau halaman Releases |
| **Claude Code (CLI)** | ✅ Terverifikasi | `npx skills add` atau tautkan ke direktori `~/.claude/skills/` |
| **`skills.sh` (`npx skills`)** | ✅ Terverifikasi | Struktur standar `skills/<name>/SKILL.md` + audit keamanan statis CI |
| **Cursor, Windsurf, Codex, ChatGPT** | 🧩 Kompatibel Markdown Standar | Format Markdown portabel (`npx skills add -a cursor` / Custom Instructions); uji pemicu pada model yang digunakan |

---

## Panduan Instalasi Cepat

```bash
# Pemasangan otomatis ke proyek aktif
npx skills add ardenpratamamaskuri404/denvora-biz-skills

# Targetkan agen AI spesifik
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a antigravity
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a claude-code
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a cursor

# Pemasangan global di komputer Anda
npx skills add ardenpratamamaskuri404/denvora-biz-skills -g
```

Atau unggah berkas `.skill` dari [`dist/`](dist/) ke Claude Desktop/Web melalui **Settings** → **Capabilities** → **Skills** → **Upload Skill**.

---

## Contoh Skenario Penggunaan

- **Setelah Telepon Klien:** *"Ini catatan call Zoom barusan, masih acak. Tolong ekstrak poin yang benar-benar diucapkan klien dan bikinkan draf rekapnya."* → **`discovery-call`**
- **Merapikan Chat WhatsApp:** *"Klien kirim pesan WA panjang soal toko batik online. Tolong buatkan brief resmi dengan batasan ruang lingkup."* → **`client-brief`**
- **Menghitung Tarif Sendiri:** *"Kebutuhan hidup dan operasional saya Rp 7,5 juta/bulan dengan kapasitas 100 jam billable. Hitungkan tarif per jam saya."* → **`pricing-strategy`**
- **Menyusun Penawaran (RAB):** *"Buatkan proposal penawaran dari brief ini dengan tarif Rp 200.000/jam dan estimasi 45 jam."* → **`quote-builder`**
- **Menindaklanjuti Penawaran:** *"Klien belum balas proposal 5 hari dan minta diskon. Buatkan balasan sopan dengan opsi pembagian fase."* → **`proposal-followup`**
- **Onboarding Klien Baru:** *"Klien baru saja setuju dan bayar DP. Siapkan agenda kickoff dan checklist materi serta akses yang aman."* → **`client-onboarding`**
- **Cek Kesiapan Rilis:** *"Toko WooCommerce klien mau tayang Senin pagi. Buatkan checklist pra-peluncuran yang terprioritas."* → **`launch-checklist`**
- **Serah Terima Proyek:** *"Website sudah disetujui. Susun berita acara serah terima, protokol akses aman, dan batas garansi bug 30 hari."* → **`handover`**
- **Copywriting Produk Digital:** *"Saya mau jual template Notion seharga Rp 149.000. Buatkan teks halaman produk yang jujur lengkap dengan syarat teknis dan FAQ."* → **`product-page`**

### Kumpulan Prompt Siap Uji (Salin & Tempel)

Ingin langsung mengetes seluruh skill tanpa merangkai prompt dari nol? Buka kumpulan lengkap prompt detail dwibahasa di **[`docs/PROMPT-PLAYBOOK.md`](docs/PROMPT-PLAYBOOK.md)** (mencakup 9 skill, uji mode ringkas, dan uji keamanan injeksi prompt dalam Bahasa Indonesia & Inggris).

Contoh prompt cepat yang bisa langsung Anda salin dan coba sekarang:

```text
Rapikan pesan WhatsApp calon klien ini menjadi brief proyek yang jelas (jangan mengarang harga atau tenggat waktu), lalu pisahkan mana pertanyaan yang paling wajib dijawab sebelum saya hitung penawaran:
"Halo mas, toko batik saya di Solo mau bikin website toko online. Mau tampilannya ringan di HP, ada katalog produk per motif, pembayaran QRIS dan transfer bank, plus cek ongkir JNE/J&T. Targetnya sebelum pameran akhir bulan depan. Untuk budget nanti disesuaikan aja sama hitungan masnya."
```

---

## Status Rilis, Wiki & Lisensi

- **Status:** **Rilis Resmi Publik (`v2.0.0`)** dengan 9 skill terverifikasi.
- **Wiki & Panduan Lengkap:** Buka [`docs/wiki/Home.md`](docs/wiki/Home.md).
- **Kebijakan Keamanan & Isu:** [`SECURITY.md`](SECURITY.md) & [`CONTRIBUTING.md`](CONTRIBUTING.md) (SLA respon isu maksimal 48 jam kerja).
- **Penulis & Pengelola:** [Arden Pratama Maskuri](https://github.com/ardenpratamamaskuri404) · **Lisensi:** [MIT](LICENSE) (Copyright &copy; 2026 Arden Pratama Maskuri).
