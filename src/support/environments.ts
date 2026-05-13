/**
 * Named E2E targets: same features/steps, different base URLs.
 *
 * Resolution order:
 * 1.STOCK_ORDER_APP_URL — full override (CI matrix, one-off runs).
 * 2. E2E_ENV — key into ENVIRONMENT_BASE_URLS (default: orange-test).
 */

export const DEFAULT_E2E_ENV = 'qa';

/** Add or edit keys here when onboarding a new deployment. */
export const ENVIRONMENT_BASE_URLS: Record<string, string> = {
  qa: 'https://frontend-production-2cc4.up.railway.app/login',
};

export function listE2eEnvironments(): string[] {
  return Object.keys(ENVIRONMENT_BASE_URLS);
}

export function appUrl(): string {
  const override = process.env.APP_URL?.trim();
  if (override) return override.replace(/\/$/, '');

  const name = (process.env.E2E_ENV ?? DEFAULT_E2E_ENV).trim();
  const url = ENVIRONMENT_BASE_URLS[name];
  if (!url) {
    throw new Error(
      `Unknown E2E_ENV "${name}". Known: ${listE2eEnvironments().join(', ')}. ` +
        'Set APP_URL, or add this key in src/support/environments.ts.',
    );
  }
  return url.replace(/\/$/, '');
}

/** Same origin as {@link appUrl}, with path `/dashboard` (handles `/login` entry URLs). */
export function appDashboardUrl(): string {
  const u = new URL(appUrl());
  u.pathname = '/dashboard';
  return u.href;
}

export function activeE2eEnvironmentName(): string {
  if (process.env.APP_URL?.trim()) return 'url-override';
  return (process.env.E2E_ENV ?? DEFAULT_E2E_ENV).trim();
}
