import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import type { PlaywrightWorld } from '../support/world';

Given('I open the login page', async function (this: PlaywrightWorld) {
  const login = new LoginPage(this.page);
  await login.goto();
});

When(
  'I sign in with email {string} and password {string}',
  async function (this: PlaywrightWorld, email: string, password: string) {
    const login = new LoginPage(this.page);
    await login.signIn(email, password);
  },
);

Then('the URL should contain {string}', async function (
  this: PlaywrightWorld,
  fragment: string,
) {
  const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  await expect(this.page).toHaveURL(new RegExp(escaped));
});
