# Playwright MCP Project Guide

## Framework analysis

This project uses a BDD end-to-end automation framework with:

- **Playwright** for browser automation
- **Cucumber** for Gherkin-based scenarios
- **TypeScript** for step definitions and page objects
- **Page Object Model** under `src/pages/`
- **Features** under `src/features/`
- **Step definitions** under `src/step_definitions/`

Core test commands from `package.json`:

- `npm run build` - TypeScript validation
- `npm run test:e2e` - Run all Cucumber E2E tests
- `npm run test:e2e:smoke` - Run smoke-tagged scenarios

## MCP setup

Install Playwright MCP globally:

```bash
npm install -g @playwright/mcp
```

Create or update `.cursor/mcp.json` with:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "playwright-mcp"
    }
  }
}
```

After updating config, restart Cursor (or reload MCP servers) so the Playwright MCP server is available to agents.
