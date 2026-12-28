import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';

// Use a different port from the real service, so both can run at once.
const port = 18081;
const address = `http://localhost:${port}`;
let app;

// Before the tests: start the service and wait until it says it is running.
before(async () => {
  app = spawn(process.execPath, ['server.js'], {
    cwd: import.meta.dirname,
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  await once(app.stdout, 'data');
}, { timeout: 10_000 });

// After the tests: stop the service.
after(() => app.kill());

test('the home address returns the service name', async () => {
  const response = await fetch(address);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).service, 'orders-api');
});

test('the health check says ok', async () => {
  const response = await fetch(`${address}/healthz`);
  assert.equal(response.status, 200);
});

test('an unknown address returns 404', async () => {
  const response = await fetch(`${address}/nothing-here`);
  assert.equal(response.status, 404);
});
