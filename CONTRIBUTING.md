# Contributing to denvora-biz-skills

Thank you for helping improve `denvora-biz-skills`. We welcome real-world edge-case prompts, bug reports, security feedback, and pull requests from freelancers, solo builders, and agencies.

All contributors are expected to uphold our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## How to Report an Issue or Weak AI Result

The most helpful contribution is **a real anonymized situation where a skill produced a weak, robotic, or hallucinated response**.

When reporting an issue, please include:
1. **Target Skill:** Which of the 9 skills was triggered (`discovery-call`, `client-brief`, `pricing-strategy`, `quote-builder`, `proposal-followup`, `client-onboarding`, `launch-checklist`, `handover`, or `product-page`).
2. **Input Prompt:** The prompt you sent (remove real client names, credentials, and confidential numbers).
3. **AI Output:** What the assistant produced.
4. **Expected Behavior:** What should have happened under `AGENTS.md` and `LEGAL-SAFETY.md`.
5. **Environment:** Model and tool used (e.g., Antigravity, Claude Code, Cursor, ChatGPT).

---

## Proposing Changes (Pull Requests)

1. **Fork & Branch:** Create a dedicated branch from `main`.
2. **Read Rules First:** Review [`AGENTS.md`](AGENTS.md) and [`docs/SKILL-AUTHORING.md`](docs/SKILL-AUTHORING.md).
3. **Keep `SKILL.md` Concise:** Under 250 lines per `SKILL.md`; place templates and question banks in `references/`.
4. **`skills.sh` Security & YAML Compliance:**
   - Include `name`, `version`, `license: MIT`, and quoted `description` (≤ 1024 chars) in frontmatter.
   - Never add executable scripts, external HTTP URLs, HTML comments, or hidden characters inside `skills/`.
5. **Rebuild & Verify Locally:**
   ```bash
   node scripts/package-skills.js
   node scripts/validate-skills.js
   node scripts/verify-all.js
   ```
6. **Update Docs:** Keep [`README.md`](README.md), [`CHANGELOG.md`](CHANGELOG.md), and [`docs/ROADMAP.md`](docs/ROADMAP.md) in sync.
7. **Submit PR:** Describe rationale, test evidence, and verification output.

---

## Contribution Rules

- **Zero-Invented Pricing:** Never add fake market rates, tax rates, or stats. Use `[FILL IN: ...]` or `[ISI: ...]`.
- **Draft Status Only:** Any output touching contracts, taxes, or compliance must include the standardized draft-only disclaimer.
- **Natural Human Tone:** Write clear, direct Indonesian and English without promotional hype, decorative emojis, or AI filler.
- **Privacy & Anonymization:** Never commit real client data or credentials.
