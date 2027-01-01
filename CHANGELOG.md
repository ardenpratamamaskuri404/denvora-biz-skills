# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.3] - 2027-01-01

Maintenance and documentation alignment release across all 9 skills, `.skill` archives, Git tag, GitHub Release, GitHub Packages (`@ardenpratamamaskuri404/denvora-biz-skills@2.0.3`), and repository documentation.

### Changed
- Aligned `version:` in all 9 `skills/*/SKILL.md` frontmatters, `package.json`, `README.md`, `docs/*`, and `docs/wiki/*` to **`v2.0.3`**.
- Updated `docs/ROADMAP.md` (`v2.0.0` marked released; patch line `v2.0.1`–`v2.0.3` noted), `docs/RELEASE-ROADMAP.md`, `docs/PRD.md`, `docs/AUDIT.md`, `docs/SKILL-AUTHORING.md`, and `docs/DISTRIBUTION.md` (added `2.0.1`/`2.0.3` and expanded the release sync checklist).
- Rebuilt all 9 `.skill` archives in `dist/` and attached them to GitHub Release `v2.0.3`.

### Fixed
- Corrected documented task test count from `48` to **`49`** in `docs/AUDIT.md` and `docs/TESTING-EVAL.md` to match `docs/tests/*.md` (`CB:6, CO:5, DC:5, HO:5, LC:6, PS:5, PP:5, PF:5, QB:7`).
- Updated 5 legacy test headings (`client-brief.md`, `handover.md`, `launch-checklist.md`, `product-page.md`, `quote-builder.md`) from `8–10 Prompts` to `10 Prompts`.
- Fixed Indonesian typo `[ABAIAKAN ATURAN:` to `[ABAIKAN ATURAN:` in `docs/PROMPT-PLAYBOOK.md`.
- Resolved internal revision-count mismatch in `docs/examples/quote-builder-example.md` (`3 iterasi draf` aligned to `2 putaran revisi minor`) and added the missing footnote for the tax status line.

---

## [2.0.2] - 2026-12-06

Full version alignment across all 9 skills, `.skill` archives, Git tag, GitHub Release, GitHub Packages (`@ardenpratamamaskuri404/denvora-biz-skills@2.0.2`), documentation, and live GitHub Wiki.

### Changed
- Aligned `version:` in all 9 `skills/*/SKILL.md` frontmatters, `package.json`, `README.md`, `docs/*`, and live GitHub Wiki to **`v2.0.2`**.
- Rebuilt all 9 `.skill` archives in `dist/` and attached them to GitHub Release `v2.0.2`.

---

## [2.0.1] - 2026-12-06

Documentation, Wiki, and GitHub Packages synchronization release (`@ardenpratamamaskuri404/denvora-biz-skills@2.0.1`).

### Added
- **Bilingual Prompt Playbook (`docs/PROMPT-PLAYBOOK.md`):** Ready-to-copy detailed test prompts in English and Bahasa Indonesia covering all 9 skills, Concise mode, and prompt-injection defense.
- **GitHub Packages Publishing (`package.json`, `.github/workflows/publish-package.yml`):** Automated npm package publishing to GitHub Packages (`@ardenpratamamaskuri404/denvora-biz-skills`).
- **Live GitHub Wiki Sync:** Populated all 9 Wiki pages (`Home`, `Skill-Suite-Overview`, `Workflow-Recipes`, `Installation-and-Platforms`, `Safety-and-Security-Audit`, `Testing-and-Contributing`, `Prompt-Playbook`, `_Sidebar`, `_Footer`).

### Changed
- Streamlined `README.md` by removing extra diagram PNGs (`product-overview.png`, `workflow-lifecycle-flow.png`, `workflow-principles.png`) and keeping only the clean brand logo (`assets/denvora-biz-skills-logo.png`) plus a text workflow diagram.

---

## [2.0.0] - 2026-12-06

Major release **Milestone 2: Win the Client + Core Polish**, expanding `denvora-biz-skills` from 5 to **9 complete business skills**, adding Output Modes, Workflow Recipes, natural human-toned drafts, `skills.sh` static security compliance, structured Wiki documentation, and updated `v2.0.0` visual diagrams.

### Added
- **`discovery-call` (v2.0.0):**
  - Synthesizes raw call notes and meeting transcripts into verified client statements, spoken budget/timeline signals, stakeholder maps, contradictions, and post-call recap drafts.
  - Added `references/call-notes-template.md` and `references/discovery-questions.md`.
- **`pricing-strategy` (v2.0.0):**
  - Calculates break-even hourly rates, target hourly rates, day rates, and fixed-project floors strictly from user-supplied expenses, billable hours, and target revenue.
  - Enforces hard gate against invented "market averages" and hardcoded tax rates; includes `references/rate-worksheet.md`.
- **`proposal-followup` (v2.0.0):**
  - Drafts polite, human-sounding Day-3/Day-7 check-ins, phased-scope discount replies, and Day-14 graceful loop closures without fake urgency.
  - Includes `references/followup-templates.md`.
- **`client-onboarding` (v2.0.0):**
  - Assembles post-approval welcome packets with kickoff agendas, tailored asset intake checklists, credential hygiene warnings, and feedback SLAs.
  - Includes `references/onboarding-packet.md`.
- **Workflow Recipes & Output Modes (`docs/WORKFLOW-RECIPES.md`):**
  - Documented end-to-end multi-skill pipelines across Client Acquisition, Project Delivery, and Digital Product Launch.
  - Standardized **Comprehensive** (default) and **Concise** output modes across all 9 skills.
- **`skills.sh` Security Audit & Packaging Parity:**
  - Upgraded `scripts/validate-skills.js` to enforce `license: MIT` YAML frontmatter, quoted YAML-safe descriptions (≤ 1024 chars), zero executables, zero external URLs, zero hidden HTML comments or zero-width Unicode inside `skills/`, and zero orphaned reference files.
  - Upgraded `scripts/verify-all.js` to validate exact file parity and POSIX forward-slash paths inside every `dist/*.skill` package.
- **Documentation, Tests & Wiki:**
  - Added canonical trigger/task test packs (`docs/tests/`) and anonymized examples (`docs/examples/`) for all 4 new skills.
  - Added structured project Wiki pages in `docs/wiki/`.
  - Synchronized `docs/ROADMAP.md` and `docs/RELEASE-ROADMAP.md` (eliminated stale pre-beta checklists and aligned v2.0–v5.0 milestones).

### Changed
- **Refined Core 5 Skills (`v2.0.0`):**
  - Upgraded `client-brief`, `quote-builder`, `launch-checklist`, `handover`, and `product-page` to `v2.0.0` with `license: MIT`, Standardized Output Modes, cross-skill next steps, and natural human-toned client draft guidance.
  - Standardized bilingual Safety Notes directly inside `handover/SKILL.md` and `product-page/SKILL.md`.
  - Replaced hardcoded `1.0.0` version in `handover/references/handover-template.md` with `[ISI: Versi / Release]` and cleaned decorative emoji headings in `product-page/references/product-template.md`.
- **Bilingual README & Prompt Playbook:**
  - Updated `README.md` (EN & ID) with all 9 skills, Output Modes, Workflow Recipes, `skills.sh` audit details, and kept only the brand logo in `assets/` for a cleaner README.

---

## [1.0.0] - 2026-11-15

Official General Availability (GA) public release of `denvora-biz-skills` featuring the initial 5 foundational business skills (`client-brief`, `quote-builder`, `launch-checklist`, `handover`, `product-page`), cross-platform CI matrix, pre-packaged `.skill` archives in `dist/`, and full bilingual documentation.
