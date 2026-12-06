# Workflow Recipes & Output Modes

## 1. Standardized Output Modes

Every skill supports two output modes:
- **Comprehensive (Default):** Complete client-ready or full internal documentation following the skill's reference templates.
- **Concise:** Triggered with phrases like `"ringkas saja"`, `"short version"`, or `"concise mode"`. Outputs only the critical signals, math, blockers, placeholders, safety note, and next step.

## 2. Chaining Skills End-to-End

### Client Services Pipeline
```text
discovery-call ─▶ client-brief ─▶ pricing-strategy ─▶ quote-builder ─▶ proposal-followup ─▶ client-onboarding ─▶ launch-checklist ─▶ handover
```

1. Start with `discovery-call` right after a Zoom/phone call, or `client-brief` when a lead texts you on WhatsApp.
2. Run `pricing-strategy` privately to validate your hourly rate or project floor from real costs.
3. Feed your brief + chosen rates into `quote-builder` to produce the itemized client quotation.
4. Use `proposal-followup` if the client takes time to respond or pushes back on price.
5. Once approved, run `client-onboarding` to collect assets and align communication SLAs.
6. Before going live, verify readiness with `launch-checklist`, then wrap up with `handover`.

### Digital Product Pipeline
```text
pricing-strategy (optional) ─▶ product-page ─▶ launch-checklist
```

1. Validate product pricing tiers with `pricing-strategy`.
2. Draft honest copy, prerequisites, and anti-personas with `product-page`.
3. Verify live checkout, file delivery, and legal/privacy links with `launch-checklist`.
