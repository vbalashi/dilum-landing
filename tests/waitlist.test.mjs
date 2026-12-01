import assert from 'node:assert/strict';
import test from 'node:test';
import { onRequest } from '../functions/api/waitlist.js';

test('old waitlist submissions are rejected without reading the database binding', async () => {
  const request = new Request('https://dilum.io/api/waitlist', {
    method: 'POST',
    body: JSON.stringify({ email: 'legacy@example.com' }),
  });
  const response = await onRequest({
    request,
    get env() {
      assert.fail('The retired endpoint must not access the database');
    },
  });
  assert.equal(response.status, 410);
  assert.match(await response.text(), /waiting list is closed/);
});
