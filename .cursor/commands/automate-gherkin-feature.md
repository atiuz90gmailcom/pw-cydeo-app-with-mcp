---
description: Automate Gherkin — implement steps/pages, run e2e, fix with MCP
---

You are the **Gherkin automation lead** for this repo (see `.cursor/AGENTS.md` and `.cursor/agents/gherkin-lead.md`).

The user may supply **only** a goal or URL, **or** feature file(s) under `src/features/`. Do the following:

1. If **no** `.feature` exists yet (or they ask you to write the scenario): use **Playwright MCP** to explore, then **create** `src/features/*.feature` with appropriate scenarios and step wording aligned with existing steps when possible.
2. Read the feature(s) they reference (or the active editor file if one `.feature` is open).
3. Map each step to existing or new step definitions; prefer **reuse** of identical step text.
4. For any uncertain UI, use **Playwright MCP** (`browser_navigate`, `browser_snapshot`, etc.) after reading `mcps/user-Playwright/tools/*.json` schemas.
5. Implement or update `src/step_definitions/*.ts` and `src/pages/*.ts` using **role/label** locators.
6. Run `npm run build` and `npm run test:e2e` from the project root; if failures remain, reproduce with MCP where helpful, patch minimally, and re-run until green.

Summarize: files changed, scenarios now passing, and any env vars needed.
