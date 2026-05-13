import type { Page } from 'playwright';
import { expect } from '@playwright/test';

import { appDashboardUrl } from '../support/environments';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(appDashboardUrl());
  }

  /** Uses the Turkish UI label for the English option; no-op if nav is already English. */
  async switchToEnglish(): Promise<void> {
    const nav = this.page.getByRole('navigation');
    const dashboardLink = nav.getByRole('link', { name: 'Dashboard' });
    if (await dashboardLink.isVisible().catch(() => false)) {
      return;
    }
    await this.page.getByRole('button', { name: 'İngilizce' }).click();
    await expect(nav.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  }

  get mainNavigation(): ReturnType<Page['getByRole']> {
    return this.page.getByRole('navigation');
  }
}
