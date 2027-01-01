# ROADMAP.md — Current Execution Plan

Active execution roadmap for `denvora-biz-skills`. For the multi-release product trajectory (`v1.0.0` through `v5.0.0`), see [`RELEASE-ROADMAP.md`](RELEASE-ROADMAP.md). For verification evidence, see [`AUDIT.md`](AUDIT.md).

Current milestone: **`v2.0.3` — Win the Client & Core Polish (Synced Maintenance Release)** (2027-01-01).

---

## Completed Baseline: `v1.0.0` — Trust & Proof (GA)

Released on 2026-11-15 with 5 core skills (`client-brief`, `quote-builder`, `launch-checklist`, `handover`, `product-page`), cross-platform CI matrix, `.skill` archives in `dist/`, and 58 recorded test evaluations. See [`AUDIT.md`](AUDIT.md) for the historical findings log.

---

## Completed Release: `v2.0.x` — Win the Client & Core Polish (`v2.0.0` → `v2.0.3`)

Initially released as `v2.0.0` on 2026-12-06, followed by maintenance & ecosystem sync patches `v2.0.1`, `v2.0.2`, and **`v2.0.3`** (2027-01-01).

### 1. Core Suite Refinement (5 Existing Skills)
- [x] Standardize `SKILL.md` frontmatter (`name`, `version: 2.0.3`, `description`, `license: MIT`) for strict YAML & `skills.sh` compatibility
- [x] Add Standardized Output Modes (`Concise` vs `Comprehensive`) across skills
- [x] Align bilingual Safety Notes across all skills (including `handover` and `product-page`)
- [x] Apply natural, human-toned draft wording (zero hype, zero AI filler) while keeping all hard gates intact
- [x] Document multi-skill **Workflow Recipes** in [`WORKFLOW-RECIPES.md`](WORKFLOW-RECIPES.md)

### 2. Milestone 2 New Skills (Win the Client)
- [x] `discovery-call` — Extract verified facts, budget signals, and decision-maker maps from call notes/transcripts
- [x] `pricing-strategy` — Calculate hourly/package rates strictly from user expenses, billable hours, and revenue targets
- [x] `proposal-followup` — Draft courteous, non-coercive proposal follow-ups and negotiation boundaries
- [x] `client-onboarding` — Assemble kickoff agendas, asset intake checklists, and communication rules
- [x] Add canonical trigger/task test suites (`docs/tests/`) and real-world examples (`docs/examples/`) for all 4 new skills

### 3. Security Audit (`skills.sh`), Wiki & Release Infrastructure
- [x] Upgrade `scripts/validate-skills.js` with `skills.sh` static security & YAML audit checks
- [x] Upgrade `scripts/verify-all.js` to verify `.skill` package entry parity with `skills/`
- [x] Create structured Wiki documentation (`docs/wiki/`) covering workflows, safety audit, and installation
- [x] Rebuild all 9 `.skill` bundles in `dist/`, update `README.md`, `CHANGELOG.md`, `SKILLS-CATALOG.md`, and `PRD.md`
- [x] Ship via `release/v2.0.0` PR to `main`, tag `v2.0.0`, and attach `.skill` packages to GitHub Releases
- [x] Sync patch line through `v2.0.3` (maintenance audit fixes: 49 task scenarios count, test headings, typo & example alignment)

---

## Upcoming Releases (Aligned with `RELEASE-ROADMAP.md`)

| Release | Version | Theme | Planned Scope | Status |
|:---:|:---:|---|---|:---:|
| **1** | `v1.0.0` | Trust & Proof (Core Suite) | `client-brief`, `quote-builder`, `launch-checklist`, `handover`, `product-page` | **Released** |
| **2** | `v2.0.x` | Win the Client (Discovery & Pricing) | Core polish + `discovery-call`, `pricing-strategy`, `proposal-followup`, `client-onboarding`, Workflow Recipes, `skills.sh` audit | **Released (`v2.0.3`)** |
| **3** | `v3.0.0` | Deliver & Protect (Project Execution) | `project-plan`, `change-request`, `status-update`, `uat-acceptance`, `payment-reminder` | Planned |
| **4** | `v4.0.0` | Grow & Prove (Reputation & Growth) | `case-study`, `testimonial-request`, `launch-sequence`, `content-brief`, `analytics-review` | Planned |
| **5** | `v5.0.0` | Scale & Ecosystem (Team & Tooling) | `subcontract-brief`, `team-sop`, `client-portal-spec`, `skill-authoring-kit`, `localize-skill` | Planned |

---

## Ongoing Community & Maintenance

- [ ] Gather anonymized real-world test runs from 5–10 freelancers and small agencies
- [ ] Turn community `weak-result` reports into regression test cases in `docs/tests/`
- [ ] Review legal-adjacent draft disclaimers yearly with qualified professionals
- [ ] Re-test installer compatibility (`npx skills`, Antigravity, Claude) as agent runtimes evolve
