import 'dotenv/config';

function positiveInteger(value: string | undefined, name: string, fallback: number): number {
  if (value === undefined || value === '') return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer; received "${value}".`);
  }
  return parsed;
}

const ci = process.env.CI === 'true';

export const appConfig = {
  baseUrl: process.env.BASE_URL ?? 'https://automationexercise.com',
  ci,
  workers: positiveInteger(process.env.WORKERS, 'WORKERS', ci ? 2 : 4),
  testTimeoutMs: positiveInteger(process.env.TEST_TIMEOUT_MS, 'TEST_TIMEOUT_MS', 45_000),
};
