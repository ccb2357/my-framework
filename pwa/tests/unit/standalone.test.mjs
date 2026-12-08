import { test, expect, vi } from 'vitest';
import { publicApp } from '../../scripts/build-config.mjs';
import { apiRequest } from '../../src/services/api.js';

test('backend capability is public and backward compatible', () => {
  const app = Object.fromEntries(['name', 'slug', 'locale', 'displayTimezone', 'appUrl', 'apiBase', 'themeColor', 'shortName', 'description', 'backgroundColor'].map(key => [key, 'fixture']));
  expect(publicApp({ app }).backendEnabled).toBe(true);
  expect(publicApp({ app: { ...app, backendEnabled: false } }).backendEnabled).toBe(false);
  expect(() => publicApp({ app: { ...app, backendEnabled: 'false' } })).toThrow();
});

test('standalone API access fails before requesting CSRF or a backend', async () => {
  const fetcher = vi.fn();
  vi.stubGlobal('__FOUNDATION_APP__', { backendEnabled: false });
  try {
    await expect(apiRequest('/api/v1/auth/login', { method: 'POST', fetcher })).rejects.toMatchObject({ status: 404 });
    expect(fetcher).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); }
});
