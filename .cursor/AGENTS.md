# Agentic framework — Gherkin → Playwright/Cucumber

## Goal

**Default:** The user authors **`src/features/*.feature`**; agents implement steps/pages, run tests, fix failures.

**Also supported:** The agent may **draft or extend the Gherkin** itself. **MCP does not write `.feature` files**—it only drives the browser (navigate, snapshot, etc.). The agent turns what it learned from MCP into **`src/features/*.feature`** text using normal file edits, then implements steps and runs **`npm run test:e2e`**.

**Playwright MCP** is for live discovery, snapshots, and debugging—not the CI runner.

## Stack (fixed)

- **Gherkin**: `src/features/`
- **Steps**: `src/step_definitions/` (TypeScript)
- **Pages**: `src/pages/` (role/label locators; no brittle CSS)
- **Hooks / world**: `src/support/world.ts`
- **Runner**: `cucumber-js` + `ts-node` (see `cucumber.js`)
- **MCP**: discover selectors and reproduce bugs in Cursor only

## Roles (who does what)

| Role | Location | Responsibility |
|------|-----------|----------------|
| **Lead** | [`.cursor/agents/gherkin-lead.md`](agents/gherkin-lead.md) | Owns end-to-end: optional MCP-led scenario draft → parse feature → plan steps → delegate → verify green |
| **Step writer** | [`.cursor/subagents/step-writer.md`](subagents/step-writer.md) | Maps steps to TS; page objects; Cucumber expressions |
| **MCP discovery** | [`.cursor/subagents/mcp-discovery.md`](subagents/mcp-discovery.md) | Navigate, `browser_snapshot`, confirm roles/labels before coding |
| **Test fixer** | [`.cursor/subagents/test-fixer.md`](subagents/test-fixer.md) | Runs CLI tests, reads output, minimal diffs until pass |

Use Cursor **Task** with `subagent_type` **`explore`** for read-only repo/feature analysis; **`shell`** for `npm run test:e2e`; **`generalPurpose`** when combining edits + MCP reasoning.

## Workflow (loop)

**If there is no feature yet (or user asks “write the scenario”):** use MCP to walk the app, capture headings/buttons from snapshots, then add a new **`src/features/*.feature`** with business-readable steps that align with existing step phrases where possible.

**Then (always):**

1. **Read** the feature (user-written or agent-drafted).
2. **Discover** (MCP): open URLs if needed; snapshot; note `getByRole` / accessible names for implementation.
3. **Implement**: new or updated step defs + page methods; reuse existing steps when wording matches.
4. **Run**: `npm run build` then `npm run test:e2e` (or `test:e2e:smoke`).
5. **Fix**: on failure, use MCP to reproduce failing step, adjust locators/timeouts, repeat until green.

## Invocations

- **Slash**: `.cursor/commands/` — e.g. `/automate-gherkin-feature`, `/e2e-run-and-fix`
- **Skill**: `.cursor/skills/gherkin-bdd-automation/SKILL.md` — say *use the gherkin-bdd-automation skill* or rely on rules when editing features

## Guardrails

- Do not commit secrets; use `.env` / CI vars for credentials.
- Prefer **exact** Gherkin step text match before inventing new steps (avoids duplicate patterns).
- After moving files, keep **`cucumber.js`** paths and **`.vscode/settings.json`** `cucumber.*` in sync.
