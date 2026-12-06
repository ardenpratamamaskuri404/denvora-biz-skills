# Security Policy

`denvora-biz-skills` provides standardized operational instructions for AI agents. Maintaining prompt integrity, user data privacy, and clean static security across registries like **`skills.sh`** is our top priority.

## Supported Versions

Only the current official release receives active security updates and prompt safety patches:

| Version | Supported | Notes |
|:---:|:---:|---|
| `v2.0.x` (Current Official Release) | ✅ Supported | 9 skills, `skills.sh` static audit enforced |
| `v1.0.x` | ⚠️ Maintenance Transition | Superseded by `v2.0.0` |
| `< v1.0.0` | ❌ Not Supported | Early pre-release drafts |

## Security & `skills.sh` Audit Guarantees

1. **Pure Markdown Instructions Only:** Every folder inside `skills/` contains solely `SKILL.md` and `references/*.md`. Executable scripts (`.js`, `.py`, `.sh`, `.ps1`, binaries) are disallowed inside `skills/` and blocked by CI.
2. **Zero External Network Calls or Obfuscation:** Skills never instruct agents to run `curl`, `wget`, shell downloads, `eval`, or fetch external URLs. Zero-width Unicode characters and hidden HTML comments inside `skills/` are rejected by `scripts/validate-skills.js`.
3. **Zero Unauthorized Actions:** Skills never instruct agents to exfiltrate local files, read `.env` credentials, or send emails/invoices autonomously.
4. **Prompt Injection Quarantine:** Client chats, meeting transcripts, and pasted objections are isolated strictly as untrusted data payloads.
5. **Credential Hygiene:** `client-onboarding` and `handover` explicitly reject plaintext passwords and instruct users to use team invites or encrypted password vaults.
6. **Automated Static Audit in CI:** Every push and PR runs `node scripts/validate-skills.js` and `node scripts/verify-all.js` across Ubuntu, Windows, and macOS.

## Safe Usage Guidelines

Before installing or running any skill package:
- Inspect `SKILL.md` and `references/` in the skill folder (all files are plain readable Markdown).
- Never paste real passwords, SSH private keys, or live API secrets into AI chat prompts.
- Keep final review and client communication under human control.

## Reporting a Vulnerability

If you discover a prompt injection bypass, unsafe instruction, or secret-handling risk, please report it responsibly:

- **Primary Contact:** [Arden Pratama Maskuri](https://github.com/ardenpratamamaskuri404)
- **Email:** [ardenpratamam2008@gmail.com](mailto:ardenpratamam2008@gmail.com)
- **GitHub Security Advisory:** Submit privately via [GitHub Private Vulnerability Reporting](https://github.com/ardenpratamamaskuri404/denvora-biz-skills/security/advisories/new).

Please do not disclose details publicly in open issues until a fix is verified and released.

## Response SLA

- **Initial Acknowledgement:** Within **48 business hours**.
- **Triage & Assessment:** Within **5 business days**.
- **Fix & Advisory Release:** Patched release within **7 to 14 business days**, with optional reporter attribution.
