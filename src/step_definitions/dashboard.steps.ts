import { DataTable, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { DashboardPage } from '../pages/DashboardPage';
import type { PlaywrightWorld } from '../support/world';

When('I open the dashboard page', async function (this: PlaywrightWorld) {
  const dashboard = new DashboardPage(this.page);
  await dashboard.goto();
});

When('I switch the interface to English', async function (this: PlaywrightWorld) {
  const dashboard = new DashboardPage(this.page);
  await dashboard.switchToEnglish();
});

Then(
  'I should see the following main navigation links:',
  async function (this: PlaywrightWorld, table: DataTable) {
    const nav = this.page.getByRole('navigation');
    for (const row of table.raw()) {
      const label = row[0]?.trim();
      if (!label) {
        continue;
      }
      await expect(nav.getByRole('link', { name: label })).toBeVisible();
    }
  },
);
