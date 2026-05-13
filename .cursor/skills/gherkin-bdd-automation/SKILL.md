---
name: gherkin-bdd-automation
description: >-
  Drafts or updates Gherkin in src/features (optionally after Playwright MCP
  discovery), implements Cucumber TypeScript steps and page objects, runs npm
  test:e2e, and fixes failures using MCP for live DOM checks. Use when the user
  adds or edits .feature files, asks the agent to write scenarios from a URL,
  automate scenarios, implement steps, or debug e2e failures in this repo.
---

# Gherkin BDD automation (this repo)

## Preconditions

- Features: `src/features/**/*.feature`
- Steps: `src/step_definitions/**/*.ts` (loaded via `cucumber.js` + `ts-node/register`)
- Pages: `src/pages/**/*.ts`
- Orchestration index: `.cursor/AGENTS.md`

## Workflow

0. **Optional — no feature yet:** Use **Playwright MCP** to explore the app (navigate, snapshot). From snapshots, draft a new `src/features/<area>.feature` with clear `Feature` / `Scenario` / steps; reuse **exact** wording from existing step definitions when you can (`grep` first).
1. Read the target feature(s) and list **all** steps (Given/When/Then/And).
2. `grep` / search `src/step_definitions` for **existing** step patterns; reuse exact wording when possible.
3. For unknown UI, use **Playwright MCP**: navigate, snapshot, confirm roles/names (see `.cursor/subagents/mcp-discovery.md`).
4. Implement missing logic in **page objects first**, then thin step defs (`PlaywrightWorld` as `this`).
5. Run `npm run build` then `npm run test:e2e` (or `npm run test:e2e:smoke`).
6. On failure, apply `.cursor/subagents/test-fixer.md`: classify, minimal patch, re-run until green.

## Locator rules

- Prefer `getByRole`, `getByLabel`, `getByPlaceholder`; avoid CSS/XPath unless unavoidable.
- Match Keycloak/app split: app may show **Sign in with Keycloak** before IdP form.

## MCP tool usage

- Inspect tool schemas under `mcps/user-Playwright/tools/*.json` before calling.
- Use MCP for **discovery and debugging**, not as the production runner.

## Done criteria

- `npm run test:e2e` passes for touched features (or agreed tag subset).
- No secrets in repo; env via `.env` / CI.

## More detail

- Lead agent charter: `.cursor/agents/gherkin-lead.md`
- Step/page conventions: `.cursor/subagents/step-writer.md`
