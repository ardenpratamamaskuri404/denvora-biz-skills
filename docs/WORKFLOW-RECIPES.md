# Workflow Recipes & Output Modes

`denvora-biz-skills` covers the freelance and agency lifecycle from first call to final handover. Each skill works standalone, or you can chain them together so verified facts flow cleanly from one stage to the next without losing boundaries.

---

## 1. Standardized Output Modes

Every skill supports two output modes when the user specifies a preference (default is **Comprehensive** unless the user asks for something quick):

| Mode | When to Use | Trigger Phrases | What Changes |
|---|---|---|---|
| **Concise** | Quick internal check, chat reply, or early triage | `"ringkas saja"`, `"short version"`, `"concise mode"`, `"poin pentingnya aja"` | Keeps core facts, blockers, math, placeholders, and safety note; trims long explanations. |
| **Comprehensive** (Default) | Formal client-ready drafts, full documentation, or first-time setup | Default, or `"versi lengkap"`, `"client-ready"`, `"comprehensive mode"` | Full structured sections, reference template layout, detailed exclusions, and draft client message. |

> Both modes strictly enforce every **Hard Gate** (zero invented pricing, `[ISI: ...]` / `[FILL IN: ...]` placeholders, prompt injection isolation, and draft-only safety notes).

---

## 2. End-to-End Agency Recipes

### Recipe A: Win the Client (First Contact → Signed Kickoff)

Use this chain when a prospective client reaches out for custom work:

1. **`discovery-call`** — Paste raw meeting notes or call transcript. Extracts spoken requirements, budget/timeline signals, stakeholders, and unanswered gaps.
2. **`client-brief`** — Refine discovery facts (or messy WhatsApp/email chats) into a clear project brief with proposed In/Out-of-Scope and blocking questions.
3. **`pricing-strategy`** — Calculate your real hourly rate, day rate, or package baseline from your own expenses, billable hours, and target income.
4. **`quote-builder`** — Combine the approved brief and your verified rates into an itemized quotation with visible math, exclusions, and revision limits.
5. **`proposal-followup`** — If the client goes quiet or asks for a discount, draft a calm, non-pushy follow-up or scope-tradeoff response.
6. **`client-onboarding`** — Once the client approves and pays the deposit, generate a welcome packet with kickoff agenda, asset intake list, and communication rules.

```text
[discovery-call] ─▶ [client-brief] ─▶ [pricing-strategy] ─▶ [quote-builder] ─▶ [proposal-followup] ─▶ [client-onboarding]
```

### Recipe B: Ship & Handover Client Work (Pre-Launch → Sign-Off)

Use this chain when development wraps up:

1. **`launch-checklist`** — Tailor a Blocker / Should / Nice pre-launch checklist for the exact stack (landing page, e-commerce, SaaS) and flag unconfirmed items.
2. **`handover`** — After launch checks pass, prepare the formal handover certificate, encrypted credential transfer protocol, 14–30 day bugfix warranty terms, and client sign-off block.

```text
[launch-checklist] ─▶ [handover]
```

### Recipe C: Digital Product Launch (Copy → Release Readiness)

Use this chain when launching your own template, course, UI kit, or micro-SaaS:

1. **`pricing-strategy`** — Validate your product pricing or tier baseline against your effort and costs (optional).
2. **`product-page`** — Draft honest landing page copy with technical prerequisites, clear anti-personas ("Who this is NOT for"), objection-handling FAQ, and refund terms.
3. **`launch-checklist`** — Verify real test purchases, digital file delivery, privacy/terms links, and launch-day monitoring.

```text
[pricing-strategy] ─▶ [product-page] ─▶ [launch-checklist]
```

---

## 3. Data Hygiene Between Skills

When passing output from one skill into the next:
- Keep **`[belum diketahui]` / `[unknown]`** and **`[ISI: ...]` / `[FILL IN: ...]`** markers intact until the user or client explicitly confirms real values.
- Never let a later skill silently convert a *proposed* assumption into a *confirmed* commitment.
- Never paste raw passwords, API keys, or private tokens when chaining `client-onboarding` or `handover`.
