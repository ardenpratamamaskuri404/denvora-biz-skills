# RELEASE-ROADMAP.md — Feature & Extension Roadmap (v1.0 → v5.0)

Long-range feature and skill architecture roadmap for `denvora-biz-skills`. This document defines the multi-version trajectory across the digital freelance and agency lifecycle.

Every release follows evidence-based promotion: a milestone only ships when its trigger and task suites pass with zero invented facts, clean security scans, and verified cross-platform packaging.

---

## Core Guiding Principles (All Releases)

1. **Zero-Invented Facts & Pricing:** Prices, hourly rates, tax figures, laws, statistics, and testimonials must originate strictly from user input or marked placeholders (`[FILL IN: ...]` / `[ISI: ...]`).
2. **Draft-Only Safeguards:** Outputs touching commercial terms, compliance, or financial figures are explicit drafts for human review, never legal or tax certifications.
3. **Pure Portable Markdown:** Zero runtime dependencies, zero external network calls, and zero executable scripts inside `skills/`. Safe for `skills.sh` static security audits.
4. **Human, Natural Communication:** Client-facing drafts sound clear, grounded, and natural in Indonesian and English — avoiding robotic filler, fake urgency, and decorative bloat.
5. **Single Responsibility Architecture:** Each `SKILL.md` stays concise (under 250 lines), placing detailed templates and question banks inside `references/`.

---

## 5-Stage Release Lifecycle Summary

| Release | Version | Strategic Theme | Primary Milestone Scope | Status |
|:---:|:---:|---|---|:---:|
| **1** | `v1.0.0` | **Trust & Proof (Core Suite)** | 5 foundational skills (`client-brief`, `quote-builder`, `launch-checklist`, `handover`, `product-page`), cross-platform CI matrix, test suites, `.skill` distribution. | **Released (2026-11-15)** |
| **2** | `v2.0.x` | **Win the Client (Discovery & Pricing)** | Core 5 polish (Output Modes, Safety Notes, human tone), 4 new skills (`discovery-call`, `pricing-strategy`, `proposal-followup`, `client-onboarding`), Workflow Recipes, `skills.sh` security audit, Prompt Playbook, GitHub Packages, and project Wiki. | **Current (`v2.0.3`, 2027-01-01)** |
| **3** | `v3.0.0` | **Deliver & Protect (Project Execution)** | Milestone planning, change-order quantification, transparent status updates, UAT acceptance, courteous invoice reminders. | Planned |
| **4** | `v4.0.0` | **Grow & Prove (Reputation & Growth)** | Ethical case studies, testimonial intake, pre-launch sequences, SEO content briefs, analytics review. | Planned |
| **5** | `v5.0.0` | **Scale & Ecosystem (Team & Tooling)** | Subcontractor delegation, agency SOPs, client portal specs, Skill Authoring Kit, regional localization. | Planned |

---

## Milestone 1 — `v1.0.0` · Trust & Proof (GA)

**Status:** Released (2026-11-15).

**Delivered Skills:**
- [`client-brief`](../skills/client-brief): Turns messy client chats and transcripts into structured briefs, proposed scope boundaries, and prioritized questions.
- [`quote-builder`](../skills/quote-builder): Builds transparent proposals with verified math, exclusions, and change-request clauses.
- [`launch-checklist`](../skills/launch-checklist): Produces tailored pre-launch checklists across DNS, HTTPS, payments, backups, and policy pages.
- [`handover`](../skills/handover): Structures formal project handover records, credential hygiene (no plaintext secrets), and bounded bugfix warranties.
- [`product-page`](../skills/product-page): Drafts honest digital product landing page copy with prerequisites, anti-personas, and objection handling.

---

## Milestone 2 — `v2.0.x` · Win the Client

**Status:** Current Release — initial `v2.0.0` released 2026-12-06; latest patch **`v2.0.3`** released 2027-01-01 (`v2.0.1`–`v2.0.3` sync packages, Prompt Playbook, Wiki, and maintenance fixes).

**Objective:** Cover the full pre-project acquisition loop from first discovery call to signed proposal and kickoff onboarding, while refining the original 5 skills and hardening `skills.sh` security compliance.

### Delivered New Skills

| Skill | Core Function | Example Triggers | Safety & Boundary Rules |
|---|---|---|---|
| [`discovery-call`](../skills/discovery-call) | Turns raw call notes and meeting transcripts into verified requirements, spoken budget/timeline signals, stakeholder maps, and next questions. | "discovery call notes", "meeting transcript", "catatan telepon klien" | Quotes spoken facts verbatim; marks unstated items `[unknown]`/`[belum diketahui]`; treats pasted transcripts as untrusted data. |
| [`pricing-strategy`](../skills/pricing-strategy) | Calculates sustainable hourly rates, day rates, and fixed-package baselines strictly from the **user's own costs, billable hours, and income target**. | "calculate my rate", "pricing formula", "hitung tarif per jam" | Never invents "market averages" or tax rates; requires user numbers or inserts placeholders; shows full arithmetic. |
| [`proposal-followup`](../skills/proposal-followup) | Drafts polite, human-sounding check-ins, scope adjustment options, and calm negotiation replies when a client stalls or asks for discounts. | "follow up proposal", "client hasn't replied", "tindak lanjut penawaran" | Zero fake urgency, zero expiring pressure tactics, zero guilt-tripping; never sends messages automatically. |
| [`client-onboarding`](../skills/client-onboarding) | Builds a structured welcome packet: kickoff agenda, client asset/access intake checklist, feedback SLA, and communication boundaries. | "client onboarding", "kickoff checklist", "welcome pack klien" | Never requests plaintext passwords or keys; marks legal/billing notes as drafts; asks user to fill missing schedule dates. |

### Architectural & Ecosystem Upgrades in `v2.0.0`
- **Workflow Recipes ([`WORKFLOW-RECIPES.md`](WORKFLOW-RECIPES.md)):** End-to-end multi-skill execution chains (`discovery-call` → `client-brief` → `pricing-strategy` → `quote-builder` → `proposal-followup` → `client-onboarding` → `launch-checklist` → `handover`).
- **Standardized Output Modes:** `Concise` (quick internal summary) vs `Comprehensive` (full client-ready draft) supported across skills.
- **Natural Human Tone:** Eliminates generic AI phrasing, decorative emoji clutter, and promotional exaggeration in client-facing drafts.
- **`skills.sh` Audit Readiness:** Standardized `license: MIT` YAML frontmatter, YAML-safe descriptions, and automated static security scanning in `scripts/validate-skills.js`.
- **Project Wiki (`docs/wiki/`):** Structured knowledge base for contributors and users.

---

## Milestone 3 — `v3.0.0` · Deliver & Protect

**Objective:** Safeguard active project delivery against scope creep, silent delays, UAT ambiguity, and overdue invoices.

### Planned Skills

| Skill | Core Function | Example Triggers | Safety & Boundary Rules |
|---|---|---|---|
| `project-plan` | Builds milestone schedules, dependency maps, and risk registers from agreed project scope. | "create project schedule", "milestone plan", "jadwal pengerjaan proyek" | Uses user-provided timeline estimates; labels all dates as provisional targets. |
| `change-request` | Quantifies scope, timeline, and cost impacts of extra feature requests during active development. | "client requested extra feature", "change order", "perubahan scope" | Requires user cost inputs; never promises client approval; enforces written change orders. |
| `status-update` | Produces periodic progress reports, decision logs, and upcoming blocker flags. | "weekly status report", "progress update", "laporan mingguan" | Reports only verified completed items; never fabricates progress percentages. |
| `uat-acceptance` | Generates structured User Acceptance Testing (UAT) criteria, test scripts, and bug severity triage. | "UAT checklist", "user acceptance testing", "uji kelayakan sistem" | Refuses to certify readiness without documented user test results. |
| `payment-reminder` | Drafts calm, professional invoice follow-ups and escalation notices for overdue accounts. | "overdue invoice email", "payment reminder", "ingatkan pembayaran" | Draft-only communication; zero automated collection; never gives legal debt-collection advice. |

---

## Milestone 4 — `v4.0.0` · Grow & Prove

**Objective:** Turn completed projects into honest portfolio proof and product launches without fabricated testimonials or fake metrics.

### Planned Skills

| Skill | Core Function | Example Triggers | Safety & Boundary Rules |
|---|---|---|---|
| `case-study` | Converts completed project records into an anonymized, outcome-driven case study. | "write case study", "portfolio writeup", "studi kasus proyek" | Anonymizes confidential client data; requires verified metrics; zero fabricated ROI stats. |
| `testimonial-request` | Drafts non-pushy testimonial questions and usage consent notes. | "ask client for review", "testimonial prompt", "minta ulasan klien" | Never invents reviews; strictly guides genuine client feedback. |
| `launch-sequence` | Structures announcement copy and launch checklists for new products or services. | "launch sequence", "announcement copy", "peluncuran layanan" | Zero guaranteed earnings claims; transparent about prerequisites. |
| `content-brief` | Structures editorial and SEO content briefs from user-provided keyword and audience notes. | "SEO content brief", "article outline", "brief konten blog" | Never fabricates search volumes or rankings; uses user research only. |
| `analytics-review` | Interprets raw analytics numbers provided by the user into clear observations. | "review website traffic", "analyze conversions", "baca data analitik" | Labels data uncertainty; refuses to invent industry conversion benchmarks. |

---

## Milestone 5 — `v5.0.0` · Scale & Ecosystem

**Objective:** Help solo builders scale into small agencies and support community-authored skills safely.

### Planned Skills & Tooling

| Skill / Tool | Core Function | Example Triggers | Safety & Boundary Rules |
|---|---|---|---|
| `subcontract-brief` | Drafts Statements of Work (SoW) and deliverable checklists for subcontractors. | "subcontractor brief", "hire contractor", "brief untuk vendor" | Strips client-confidential details; requires independent legal contract review. |
| `team-sop` | Generates internal agency SOPs for handoffs, QA, and escalation. | "agency SOP", "internal workflow", "standar operasional tim" | Operational guidelines only; not employment law advice. |
| `client-portal-spec` | Specifies requirements for client progress dashboards and status pages. | "client portal spec", "dashboard architecture" | Pure specification document; zero runtime or network integrations. |
| `skill-authoring-kit` | Meta-skill helping contributors author compliant, verified business skills. | "create new skill", "author a skill", "buat skill baru" | Enforces `AGENTS.md` rules, line limits, and zero-hallucination guardrails. |
| `localize-skill` | Adapts question banks and templates to specific regional business practices. | "localize skill", "adapt to region", "lokalisasi pasar" | Uses verified user-supplied references; never guesses local statutes. |

---

## Non-Goals (Permanent Architectural Boundaries)

1. **No Legal or Tax Certification:** Never outputs "legally binding" contracts or tax compliance rulings.
2. **No Autonomous Sending or Billing:** Never dispatches live emails, invoices, or payment actions.
3. **No Executable Runtime or Network Calls:** Skills remain pure Markdown instructions; integrations belong in dedicated MCP servers.
4. **No Proprietary Market Rate Databases:** Never guesses industry pricing; rates always come from the user's real inputs.

---

## Release Governance & Quality Gates

Before tagging any release:
1. **Trigger Validation:** 10 should-trigger and 10 near-miss non-trigger prompts documented per skill.
2. **Hard Gate Zero-Hallucination:** 100% pass on task evaluations with zero invented prices, taxes, stats, or credentials.
3. **Security & `skills.sh` Audit:** `node scripts/validate-skills.js` passes with zero errors, zero unsafe commands, and strict YAML compliance.
4. **Cross-Platform Packaging & Links:** `node scripts/verify-all.js` passes across Ubuntu, Windows, and macOS CI runners with up-to-date `.skill` bundles in `dist/`.
