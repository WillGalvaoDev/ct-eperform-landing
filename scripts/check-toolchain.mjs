import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const expected = readFileSync('.node-version', 'utf8').trim();
assert.equal(process.versions.node, expected, `Use Node ${expected}`);
// npm exec can inherit its parent's user-agent. Query the actual CLI running this script.
const npm = process.env.npm_execpath
  ? execFileSync(process.execPath, [process.env.npm_execpath, '--version'], { encoding: 'utf8' }).trim()
  : execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['--version'], { encoding: 'utf8', shell: process.platform === 'win32' }).trim();
assert.equal(npm, '11.13.0', 'Use npm 11.13.0');
console.log(`Node ${process.versions.node}; npm ${npm}`);
