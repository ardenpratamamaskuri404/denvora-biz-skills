# PRD: denvora-biz-skills

**Version:** 2.0.3 (Official Release — Win the Client + Core Suite) · **Owner:** Arden Pratama Maskuri · **Status:** Released

## 1. Summary

An open-source collection of pure-Markdown agent skills that equip AI assistants (Antigravity, Claude, Claude Code, Cursor, and `skills.sh`-compatible agents) to handle the commercial and operational side of digital freelance and agency work: from initial discovery calls and rate math to proposals, onboarding, pre-launch QA, project handover, and product landing pages.

## 2. Problem

1. Discovery calls and messy WhatsApp chats create unclear scope, hidden decision makers, and unpaid rework.
2. Freelancers guess hourly or project rates without checking living costs, overhead, and real billable capacity.
3. Quotes skip exclusions, revision caps, and visible arithmetic checks.
4. Silence after proposals leads to desperate discounting or fake urgency.
5. Client onboarding scatters passwords in chat and misses feedback SLAs.
6. Launches skip basics (live test payments, backups, privacy links), handovers lack warranty limits, and digital product pages overpromise with fake social proof.
7. Default LLMs tend to **invent numbers, sound robotic, hide uncertainty, and overstep into legal/tax advice.**

## 3. Users

| Segment | Need |
|---|---|
| Freelancers (web, design, writing, dev) | Clear discovery notes, sustainable rate math, honest quotes, smooth onboarding & handovers |
| Small studios / solo founders | Repeatable end-to-end SOPs from first call to final sign-off |
| Beginners starting to sell services | Guidance on pricing math, scope protection, and client communication |
| Digital product creators | Transparent product copywriting with prerequisites and anti-personas |

Primary languages: Indonesian and English.

## 4. Goals and Non-Goals

**Goals**
1. A cohesive suite of **9 tested, single-responsibility skills** covering the end-to-end client and product lifecycle.
2. Honest, human-toned drafts: zero invented numbers, explicit assumptions, natural Indonesian & English, and clear "draft only" disclaimers.
3. Zero-dependency portability and clean **`skills.sh` static security audit** readiness (`license: MIT`, strict YAML, zero scripts/network calls inside `skills/`).
4. Standardized **Output Modes** (`Concise` vs `Comprehensive`) and documented **Workflow Recipes**.

**Non-Goals**
- No legal, tax, or accounting advice or certified contracts.
- No autonomous email sending, invoicing, or live payment execution.
- No executable code runtime or external network requests inside `skills/`.
- Not a CRM, calendar, or billing backend.

## 5. Principles

1. Ask before assuming; separate "client said" from "assumed".
2. Never invent prices, rates, taxes, laws, testimonials, or statistics.
3. Draft for human review; never act autonomously.
4. Keep `SKILL.md` concise (<250 lines); put templates and question banks in `references/`.
5. Write clearly and naturally in the user's language without AI fluff.

## 6. Scope — 9 Skills (`v2.0.3`)

### Acquisition & Win the Client (New in `v2.0.0`)
| ID | Skill | Description | Status |
|---|---|---|:---:|
| S-1 | `discovery-call` | Extracts verified facts, spoken budget/timeline signals, and stakeholder maps from call notes | Released (`v2.0.3`) |
| S-2 | `pricing-strategy` | Calculates hourly, day, and project floor rates strictly from user expenses and billable hours | Released (`v2.0.3`) |
| S-3 | `proposal-followup` | Drafts diplomatic check-ins and phased scope trade-offs without fake urgency | Released (`v2.0.3`) |
| S-4 | `client-onboarding` | Builds kickoff agendas, secure asset intake checklists, and feedback SLAs | Released (`v2.0.3`) |

### Core Operations & Product Launch (Polished in `v2.0.0`)
| ID | Skill | Description | Status |
|---|---|---|:---:|
| S-5 | `client-brief` | Structures messy client chats into actionable briefs, proposed scope, and blocking questions | Released (`v2.0.3`) |
| S-6 | `quote-builder` | Builds honest fee proposals with verified math, exclusions, and revision rules | Released (`v2.0.3`) |
| S-7 | `launch-checklist` | Generates tailored pre-flight checklists across payments, SEO, legal, and backups | Released (`v2.0.3`) |
| S-8 | `handover` | Structures formal handover records, credential hygiene, warranty boundaries, and sign-off | Released (`v2.0.3`) |
| S-9 | `product-page` | Drafts honest digital product copywriting with prerequisites and anti-personas | Released (`v2.0.3`) |

## 7. Success Metrics

| Metric | How Measured | Target | `v2.0.3` Status |
|---|---|---|---|
| Trigger test coverage | 10 should + 10 should-not prompts per skill | 100% of skills | **9 / 9 skills** (180 trigger prompts) |
| "Invented number" incidents | Task tests (hard gate) | **0** | **0 failures** |
| Security & YAML compliance | `node scripts/validate-skills.js` | 100% pass | **100% Pass (`skills.sh` audit)** |
| Packaging & link integrity | `node scripts/verify-all.js` | 0 failures | **0 Failures (9 `.skill` bundles)** |

## 8. Release Criteria (`v2.0.3`)

- [x] All 9 skills valid under `scripts/validate-skills.js` (`<250` lines, strict YAML, `license: MIT`, `skills.sh` security scan)
- [x] Trigger & task test packs documented in `docs/tests/*.md` and examples in `docs/examples/*.md` for all 9 skills
- [x] Standardized Output Modes (`Concise` / `Comprehensive`) and Workflow Recipes (`docs/WORKFLOW-RECIPES.md`) published
- [x] All 9 `.skill` archives rebuilt and verified in `dist/` via `scripts/verify-all.js`
- [x] Cross-platform CI matrix passing on Ubuntu, Windows, and macOS
- [x] Bilingual README, updated product visuals, Wiki (`docs/wiki/`), ROADMAP, and CHANGELOG synchronized
