# Subagent brief: Test runner & fixer

## Commands (repo root)

```bash
npm run build
npm run test:e2e
# or
npm run test:e2e:smoke
```

## Fix loop

1. Parse the **first** failure: scenario name, step text, assertion vs timeout.
2. Classify: **locator**, **timing**, **data/env**, **state** (already logged in, etc.).
3. Apply the **smallest** change: page method > step > feature text order of preference.
4. Re-run the **narrowest** command that reproduces (single tag if tagged).
5. Stop when **all** scenarios pass or user aborts.

## MCP coordination

- If failure is “element not found” and snapshot is stale, use MCP **navigate + snapshot** on the same path the test uses.
- Do not replace Cucumber with MCP in CI; MCP informs the fix only.
