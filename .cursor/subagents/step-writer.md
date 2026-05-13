# Subagent brief: Step & page writer

## Scope

Implement Cucumber step definitions in TypeScript and supporting **page objects** under `src/pages/`.

## Conventions

- **World type**: use `PlaywrightWorld` from `src/support/world.ts` as `this` type in steps.
- **Locators**: `page.getByRole`, `getByLabel`, `getByPlaceholder`; regex name matchers when casing varies.
- **URLs**: read from `process.env` with fallback in page helpers (see `stockOrderApp.page.ts`).
- **Async**: every step `async`; no discarded promises.

## File placement

- One domain bundle per file is fine (e.g. `stock_order.steps.ts`); split when > ~120 lines or distinct bounded contexts.
- Page class = one primary app or bounded screen; methods named by **user intent** (`gotoEntry`, `signInWithKeycloak`).

## Anti-patterns

- Raw `page.goto` scattered across many steps without page object.
- CSS/XPath unless product team explicitly requires it.
- Duplicating the same locator string in three steps—extract to page method.
