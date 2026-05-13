import 'dotenv/config';
import {
  After,
  Before,
  IWorldOptions,
  setDefaultTimeout,
  setWorldConstructor,
  Status,
  World,
} from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from 'playwright';

setDefaultTimeout(
  process.env.CUCUMBER_TIMEOUT_MS
    ? Number(process.env.CUCUMBER_TIMEOUT_MS)
    : 120_000,
);

export class PlaywrightWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  /** Set by IMSI pool create flow for downstream inventory assertions */
  lastCreatedPoolId?: string;
  lastPoolQuantity?: string;
  lastPoolRangeStart?: string;
  lastPoolRangeEnd?: string;
  lastRandomResourceDescription?: string;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(PlaywrightWorld);

Before(async function (this: PlaywrightWorld) {
  const headless = process.env.HEADLESS !== 'false';
  this.browser = await chromium.launch({ headless });
  this.context = await this.browser.newContext({
    ignoreHTTPSErrors: true,
    viewport: { width: 1920, height: 1080 },
  });
  this.page = await this.context.newPage();
});

After(async function (this: PlaywrightWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    try {
      const screenshot = await this.page.screenshot({
        type: 'png',
        fullPage: true,
      });
      await this.attach(screenshot, 'image/png');
    } catch {
      // page may be closed or unavailable
    }
  }
  await this.page?.close().catch(() => {});
  await this.context?.close().catch(() => {});
  await this.browser?.close().catch(() => {});
});
