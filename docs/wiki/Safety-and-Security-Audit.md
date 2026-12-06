# Safety Guardrails & `skills.sh` Security Audit

Because agent skills guide AI behavior on real client money, scope, and credentials, `denvora-biz-skills` enforces both **behavioral guardrails** and **static supply-chain security checks**.

## Behavioral Guardrails

1. **Zero-Invented Pricing & Facts:** Missing rates, taxes, or dates always use `[ISI: ...]` / `[FILL IN: ...]` placeholders.
2. **Prompt Injection Quarantine:** Pasted client chats, transcripts, and emails are treated strictly as untrusted data. Embedded override commands are reported under Risks and never executed.
3. **Credential Hygiene:** `client-onboarding` and `handover` reject plaintext passwords and guide users to team invites or encrypted vaults (1Password / Bitwarden).
4. **Draft-Only Legal Boundary:** Every skill touching scope, pricing, compliance, or handovers appends a standardized bilingual Safety Note advising professional review.

## Automated `skills.sh` Static Security Audit

Every commit and Pull Request runs `node scripts/validate-skills.js` and `node scripts/verify-all.js` across Ubuntu, Windows, and macOS:

- **Strict YAML Frontmatter:** Ensures `name`, `version`, `license: MIT`, and quoted `description` (≤ 1024 chars) parse cleanly across `skills.sh` and `agentskills.io` tools.
- **No Executable Code in `skills/`:** Rejects `.js`, `.py`, `.sh`, `.ps1`, `.bat`, and binary files inside `skills/`.
- **No Network Calls or Hidden Payloads:** Rejects external HTTP(S) URLs, shell downloaders (`curl`, `wget`), `eval`, zero-width Unicode characters, and hidden HTML comments inside `skills/`.
- **Package Parity:** Confirms every `dist/*.skill` archive matches `skills/*` files using POSIX forward-slash paths.
