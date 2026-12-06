# Installation & Platform Guide

## Method 1: Universal Skills CLI (`npx skills` / `skills.sh`)

```bash
# Auto-detect project agent
npx skills add ardenpratamamaskuri404/denvora-biz-skills

# Target a specific agent
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a antigravity
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a claude-code
npx skills add ardenpratamamaskuri404/denvora-biz-skills -a cursor

# Install globally
npx skills add ardenpratamamaskuri404/denvora-biz-skills -g
```

## Method 2: `.skill` Archive Upload (Claude Desktop & Web)

1. Download the `.skill` files from `dist/` or the [GitHub Releases](https://github.com/ardenpratamamaskuri404/denvora-biz-skills/releases) page.
2. Open Claude → **Settings** → **Capabilities** → **Skills** → **Upload Skill**.

## Method 3: GitHub Packages (npm)

```bash
npm install @ardenpratamamaskuri404/denvora-biz-skills --registry=https://npm.pkg.github.com
```

## Method 4: Manual Copy

Copy any folder from `skills/<skill-name>/` into your agent's skill directory:
- Antigravity (project): `.agent/skills/`
- Antigravity (global): `~/.gemini/antigravity/skills/`
- Claude Code: `~/.claude/skills/`

## Platform Verification Status

- **Verified:** Antigravity (`v2.0+` / CLI), Claude Desktop & Web, Claude Code, `skills.sh` (`npx skills`).
- **Standard Markdown Compatible:** Cursor, Windsurf, ChatGPT Custom Instructions, LangChain/CrewAI/AutoGen (portable Markdown format; test prompts against your chosen model).
