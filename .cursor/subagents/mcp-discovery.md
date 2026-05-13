# Subagent brief: MCP browser discovery (Playwright MCP)

## When to use

Before coding uncertain flows (SSO, modals, dynamic labels) or when **Cucumber fails** and the DOM is unknown.

## Tooling

- Use the **Playwright MCP** server configured for this project (`user-Playwright` / `@playwright/mcp`).
- **Always** read MCP tool schemas under `mcps/<server>/tools/*.json` before calling tools (project policy).

## Sequence

1. `browser_navigate` to the relevant URL (or continue session if already there).
2. `browser_snapshot` (or wait helpers) to capture accessibility tree.
3. Prefer **roles and accessible names** from the snapshot when proposing `getByRole` in code.
4. After login flows, wait for **stable** post-auth UI (URL or landmark) before asserting.

## Deliverable

- Short list of **recommended locators** + any **wait** conditions for the step writer—not permanent test code in MCP; production tests stay in the repo.
