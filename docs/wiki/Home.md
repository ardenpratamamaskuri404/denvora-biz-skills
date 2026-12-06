# Welcome to the `denvora-biz-skills` Wiki

**denvora-biz-skills** (`v2.0.0`) is an open-source suite of **9 pure-Markdown AI agent skills** designed for freelancers, solo builders, and small digital agencies.

Instead of letting an AI assistant invent prices, accept vague scope, leak passwords in handovers, or claim legal compliance, these skills embed practical agency SOPs directly into your AI's working context.

---

## Quick Navigation

- **[[Skill Suite Overview|Skill-Suite-Overview]]** — All 9 skills across Acquisition, Delivery, Launch, and Digital Products
- **[[Workflow Recipes & Output Modes|Workflow-Recipes]]** — Chaining skills end-to-end and switching between `Concise` and `Comprehensive` output
- **[[Installation & Platform Guide|Installation-and-Platforms]]** — Installing via `npx skills` (`skills.sh`), `.skill` bundles, or manual folders
- **[[Safety Guardrails & skills.sh Security Audit|Safety-and-Security-Audit]]** — Zero-invented pricing, prompt injection quarantine, credential hygiene, and static CI checks
- **[[Testing & Contributing|Testing-and-Contributing]]** — Trigger packs, with/without rubric, and pull request checklist
- **[Prompt Playbook (EN & ID)](../PROMPT-PLAYBOOK.md)** — Ready-to-copy detailed test prompts for all 9 skills

---

## Core Design Philosophy

1. **Facts before assumptions:** Quote what the client actually said; label unknowns as `[unknown]` or `[belum diketahui]`.
2. **Zero invented numbers:** Rates, budgets, taxes, and discounts come strictly from user inputs or `[ISI: ...]` / `[FILL IN: ...]` placeholders.
3. **Human, natural drafts:** Direct Indonesian and English copy without robotic filler, decorative emoji spam, or fake urgency.
4. **Draft-only boundaries:** Operational drafts for human review, never certified legal, tax, or accounting advice.
5. **Zero dependencies & `skills.sh` safe:** Pure readable Markdown only — no scripts, binaries, or hidden network calls inside `skills/`.
