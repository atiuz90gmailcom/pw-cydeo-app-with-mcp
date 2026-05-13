import type { Page } from 'playwright';

import { appUrl } from '../support/environments';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(appUrl());
  }

  async signIn(email: string, password: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'E-posta' }).fill(email);
    await this.page.getByRole('textbox', { name: 'Şifre' }).fill(password);
    await this.page.getByRole('button', { name: 'Giriş yap' }).click();
  }
}
