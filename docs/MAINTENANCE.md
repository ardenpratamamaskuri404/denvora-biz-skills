# MAINTENANCE.md

Skills are pure Markdown, so upkeep stays lightweight. Keep it that way.

## 1. What needs care

| Area | Why | Frequency |
|---|---|---|
| Install commands and paths | Agents and `npx skills` conventions evolve | Before each release; when users report issues |
| Skill behavior & tone | Models update; outputs can drift toward AI filler | Re-run evaluations each release |
| Issues and PRs | Community edge cases | Weekly triage (48-hour SLA) |
| Legal-adjacent wording | Norms and disclaimers change | Review yearly with a qualified professional |
| Security & `skills.sh` audits | Supply-chain checks tighten | Every commit via CI (`validate-skills.js`) |

## 2. Support policy

- Status label: **`v2.0.2` (Official Release — 9 Skills)**.
- Typical issue response SLA: **48 business hours**.
- Not supported: legal/tax certifications, custom private consulting quotes.
- Maintainer: Arden Pratama Maskuri.

## 3. Triage

- Labels: `bug`, `weak-result`, `new-skill`, `docs`, `question`, `good-first-issue`.
- Weak-result reports become regression test cases in `docs/tests/`.
- Close stale questions politely after requesting reproduction details.

## 4. Automation

- Cross-platform CI matrix (`.github/workflows/validate-skills.yml`) on `ubuntu-latest`, `windows-latest`, and `macos-latest`.
- `scripts/validate-skills.js`: checks YAML frontmatter (`name`, `version`, `license`, `description`), line-count limits (`<250` lines), `skills.sh` static security rules, secrets, and placeholders.
- `scripts/verify-all.js`: checks relative links, referenced files, and `.skill` zip entry parity in `dist/`.

## 5. Keeping scope focused

- Keep all 9 active skills sharp, concise, and free of hallucinated numbers before expanding to Milestone 3 (`v3.0.0`).
- Park high-risk legal/tax topics unless reviewed by a qualified professional.
