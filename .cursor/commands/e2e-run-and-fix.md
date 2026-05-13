---
description: Run Cucumber e2e and fix failures (optionally using Playwright MCP)
---

Run **`npm run build`** then **`npm run test:e2e`** (or `npm run test:e2e:smoke` if the user asked for smoke only) from the repo root.

If anything fails:

1. Parse the failure (step, locator, timeout).
2. Apply the smallest fix in `src/step_definitions` or `src/pages`.
3. If the DOM is unclear, use **Playwright MCP** to navigate and snapshot the same flow (read MCP tool schemas under `mcps/user-Playwright/tools/` first).
4. Re-run tests until green or blocked by environment.

Report final command output status and what changed.
