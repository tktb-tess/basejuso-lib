import { test } from 'vite-plus/test';
import { toBasejuso, fromBasejuso } from '../src/index.ts';

test('encode correctly', async (ctx) => {
  const sample = crypto.getRandomValues(new Uint8Array(1024));
  const encoded = toBasejuso(sample);
  ctx.expect(sample).toStrictEqual(fromBasejuso(encoded));
});
