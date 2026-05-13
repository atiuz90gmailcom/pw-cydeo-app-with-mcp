# User guide (English) — Gherkin, agents, and Playwright MCP

Turkish version: [USERGUIDE.tr.md](USERGUIDE.tr.md)

## What this project gives you

- **Gherkin** scenarios in `src/features/**/*.feature`
- **Cucumber** + **TypeScript** step definitions in `src/step_definitions/`
- **Page objects** in `src/pages/` (prefer role/label locators)
- **Official E2E runner**: `npm run build` then `npm run test:e2e` (see `package.json`)
- **Playwright MCP** in Cursor (see `.cursor/mcp.json`) for live discovery and debugging—not a replacement for Cucumber

Orchestration for AI assistants: [`.cursor/AGENTS.md`](.cursor/AGENTS.md). Optional skill: [`.cursor/skills/gherkin-bdd-automation/SKILL.md`](.cursor/skills/gherkin-bdd-automation/SKILL.md).

## Before you start

1. Install dependencies: `npm install`
2. Install Playwright browsers if needed: `npx playwright install`
3. Configure environment variables via `.env` (do not commit secrets). Use the same variables your features expect (URLs, credentials, etc.).
4. In Cursor, ensure **Playwright MCP** is enabled and healthy (MCP panel). This repo typically uses `.cursor/mcp.json` with `npx` and `@playwright/mcp`.

## Daily workflow (human or agent)

1. Author or edit `src/features/<area>.feature`
2. Implement or adjust steps and pages until scenarios match the UI
3. Run `npm run build` then `npm run test:e2e` (or `npm run test:e2e:smoke` for `@smoke` only)

## Slash commands (Cursor)

| Command | Use when |
|--------|----------|
| `/automate-gherkin-feature` | You want the full loop: optional MCP exploration → implement steps/pages → run tests → fix failures |
| `/e2e-run-and-fix` | You mainly want `build` + `test:e2e`, then minimal fixes (MCP if DOM is unclear) |

Command definitions live under [`.cursor/commands/`](.cursor/commands/).

## How agents and MCP work together

- **Cucumber + Playwright (CLI)** = source of truth for pass/fail and CI-style runs.
- **Playwright MCP** = Cursor-only browser the agent can navigate and snapshot to learn real accessible names, redirects (for example IdP), and flaky steps.

The agent should **translate** MCP observations into code in `src/pages` and `src/step_definitions`. MCP supports discovery; it does not write `.feature` files by itself.

## Copy-paste prompts for the agent

Replace placeholders in `ALL_CAPS`. You can paste these into Cursor chat or combine with `/automate-gherkin-feature`.

### A. Single feature file (implement or complete automation)

```text
You are the Gherkin automation lead for this repo (see .cursor/AGENTS.md).

Target feature: src/features/MY_FEATURE.feature

1. Read the feature and list every step (Given/When/Then/And).
2. Grep src/step_definitions for existing bindings; reuse exact step wording when possible.
3. If any UI or auth flow is unclear, use Playwright MCP (navigate + snapshot) then update page objects and steps.
4. Run npm run build and npm run test:e2e until green. Summarize files changed and any env vars required.
```

### B. URL + goal (“verify this”) when no feature exists yet

```text
You are the Gherkin automation lead (see .cursor/AGENTS.md).

Goal: ONE_SENTENCE_GOAL (e.g. "smoke login and land on dashboard")
Start URL: https://EXAMPLE.COM/path

1. Use Playwright MCP to explore the flow and capture headings/buttons from snapshots.
2. Create or extend src/features/AREA.feature with clear Feature/Scenario text; align step phrases with existing steps where possible (grep first).
3. Implement missing step definitions and page objects (getByRole/getByLabel).
4. Run npm run build and npm run test:e2e until green. Note required .env variables without committing secrets.
```

### C. Red build — fix with logs (MCP optional)

```text
Run npm run build and npm run test:e2e. If anything fails:
1. Parse the failing step and stack trace.
2. Apply the smallest fix in src/step_definitions or src/pages.
3. If the DOM or redirect is unclear, reproduce with Playwright MCP (navigate + snapshot) then patch and re-run until green.
```

### D. Smoke-only run

```text
Run npm run build and npm run test:e2e:smoke. Fix any failures with minimal diffs; use MCP only if you cannot explain the failure from logs alone.
```

## Quick reference

| Topic | Location |
|--------|----------|
| Agent roles and MCP loop | `.cursor/AGENTS.md` |
| Slash commands | `.cursor/commands/` |
| Cucumber paths and Allure | `cucumber.js` |
| NPM scripts | `package.json` |
| MCP server config | `.cursor/mcp.json` |
