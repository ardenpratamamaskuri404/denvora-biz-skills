# DISTRIBUTION.md

## 1. Repo layout for installers

Keep each skill in `skills/<name>/SKILL.md` with optional `references/`. This layout matches the `agentskills.io` / `skills.sh` (`npx skills`) standard.

## 2. Install methods

| Method | Command / action |
|---|---|
| Skills CLI (project) | `npx skills add ardenpratamamaskuri404/denvora-biz-skills` |
| Skills CLI (targeted) | `npx skills add ardenpratamamaskuri404/denvora-biz-skills -a antigravity` (or `claude-code`, `cursor`, `codex`) |
| Skills CLI (global) | `npx skills add ardenpratamamaskuri404/denvora-biz-skills -g` |
| GitHub Packages (npm) | `npm install @ardenpratamamaskuri404/denvora-biz-skills --registry=https://npm.pkg.github.com` |
| Manual | Copy `skills/<name>/` to `.agent/skills/` (project) or `~/.gemini/antigravity/skills/` (global); restart the agent session |
| Claude web/desktop | Upload any `.skill` file from `dist/` or GitHub Releases in Settings → Capabilities → Skills |

Always verify flags and paths against the installer's current documentation.

## 3. Packaging `.skill` files

Each skill is packaged as a `.skill` zip archive in `dist/` using forward-slash POSIX entry names:

```bash
node scripts/package-skills.js
```

Verify bundle integrity and exact parity with `skills/` using `node scripts/verify-all.js`.

## 4. Versioning

- Semantic versioning for the repo and skills: `0.1.0`, `1.0.0`, `2.0.0`, `2.0.1`, `2.0.2`, `2.0.3`.
- Keep `SKILL.md` frontmatter `version:`, `package.json`, `README.md` tables, `CHANGELOG.md`, `docs/*`, `docs/wiki/*`, and `dist/*.skill` synchronized.

## 5. Release steps

1. Ensure `node scripts/validate-skills.js` and `node scripts/verify-all.js` pass with zero errors.
2. Rebuild all `.skill` archives via `node scripts/package-skills.js`.
3. Update `package.json`, `README.md`, `CHANGELOG.md`, `docs/ROADMAP.md`, `docs/RELEASE-ROADMAP.md`, `docs/SKILLS-CATALOG.md`, `docs/PRD.md`, `docs/AUDIT.md`, `docs/MAINTENANCE.md`, `docs/PROMPT-PLAYBOOK.md`, `docs/TESTING-EVAL.md`, `docs/DISTRIBUTION.md`, `docs/wiki/*`, and `SECURITY.md` (when minor/major support lines change).
4. Open a PR from `release/vX.Y.Z` to `main`, verify cross-platform CI passes, merge, and delete the release branch.
5. Tag `vX.Y.Z` on `main` and create a GitHub Release with all `.skill` files from `dist/` attached (triggers `Publish GitHub Package`).

## 6. Repo metadata & `skills.sh` discovery

**GitHub description:**
```text
Standardized agent skills for freelancers and digital agencies: discovery calls, briefs, pricing math, quotes, follow-ups, onboarding, launch checklists, handovers, and product pages.
```

**Suggested topics:**
```text
agent-skills, ai-skills, skills-sh, freelancer, discovery-call, client-brief, pricing-strategy, quote-builder, proposal-followup, client-onboarding, launch-checklist, handover, product-page, antigravity, claude-code, open-source
```
