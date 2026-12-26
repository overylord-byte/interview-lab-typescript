import { expect, test } from 'vitest';
import { status } from './index.js';

test('reports sandbox readiness', () => {
  expect(status()).toBe('TypeScript sandbox ready');
});
