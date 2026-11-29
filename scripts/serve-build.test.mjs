import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { request } from 'node:http';
import { startBuildServer } from './serve-build.mjs';

test('static validator serves only its root and rejects foreign origins/methods', async () => {
  const root = await mkdtemp(join(tmpdir(), 'eperform-server-test-'));
  let server;
  try {
    await writeFile(join(root, 'index.html'), '<h1>fixture</h1>');
    server = await startBuildServer({ root, port: 0 });
    const url = `http://127.0.0.1:${server.address().port}`;
    const response = await fetch(url);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-security-policy'), /frame-ancestors 'none'/);
    assert.equal(response.headers.get('x-frame-options'), 'DENY');
    assert.equal(await response.text(), '<h1>fixture</h1>');
    assert.equal(response.headers.get('access-control-allow-origin'), null);
    assert.equal(response.headers.get('content-encoding'), 'gzip');
    const identity = await fetch(url, { headers: { 'Accept-Encoding': 'gzip;q=0' } });
    assert.equal(identity.headers.get('content-encoding'), null);
    assert.equal(await identity.text(), '<h1>fixture</h1>');
    for (const path of ['/package.json', '/@vite/client', '/__open-in-editor', '/%2e%2e/package.json', '/nested/']) {
      assert.equal((await fetch(url + path)).status, 404, path);
    }
    assert.equal((await fetch(url, { headers: { Origin: 'https://untrusted.example' } })).status, 403);
    // fetch normalizes Host; use a raw HTTP request to actually exercise this boundary.
    const foreignHostStatus = await new Promise((ok, fail) => {
      const req = request(url, { headers: { Host: 'untrusted.example' } }, res => { res.resume(); ok(res.statusCode); });
      req.once('error', fail);
      req.end();
    });
    assert.equal(foreignHostStatus, 403);
    assert.equal((await fetch(url, { method: 'POST' })).status, 405);
  } finally {
    if (server) await new Promise((ok) => server.close(ok));
    // root is the exact directory returned by mkdtemp, never a user-supplied path.
    await rm(root, { recursive: true, force: true });
  }
});
