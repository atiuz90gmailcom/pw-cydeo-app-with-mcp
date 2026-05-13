import {
  Before,
  After,
  Status,
  setDefaultTimeout,
} from '@cucumber/cucumber';

import {
  chromium,
  Browser,
  BrowserContext,
  Page,
} from '@playwright/test';

import fs from 'fs';

setDefaultTimeout(60 * 1000);

let browser: Browser | undefined;
let context: BrowserContext | undefined;
let page: Page | undefined;

Before(async function () {
  browser = await chromium.launch({
    headless: false,
  });

  context = await browser.newContext({
    recordVideo: {
      dir: 'test-results/videos',
    },
  });

  page = await context.newPage();

  this.page = page;
});

After(async function (scenario) {
  const currentPage = page;
  const currentContext = context;
  const currentBrowser = browser;

  if (
    scenario.result?.status === Status.FAILED &&
    currentPage
  ) {
    try {
      const screenshot = await currentPage.screenshot({
        path: `test-results/screenshots/${scenario.pickle.name}.png`,
        type: 'png',
        fullPage: true,
      });
      await this.attach(screenshot, 'image/png');
    } catch {
      // e.g. page never navigated or already closed
    }
  }

  const video = currentPage?.video();

  if (currentPage) {
    await currentPage.close().catch(() => undefined);
  }
  if (currentContext) {
    await currentContext.close().catch(() => undefined);
  }

  if (video) {
    try {
      const videoPath = await video.path();
      if (videoPath && fs.existsSync(videoPath)) {
        const videoBuffer = fs.readFileSync(videoPath);
        await this.attach(videoBuffer, 'video/webm');
      }
    } catch {
      // path may be unavailable if launch failed early
    }
  }

  if (currentBrowser) {
    await currentBrowser.close().catch(() => undefined);
  }

  browser = undefined;
  context = undefined;
  page = undefined;
});