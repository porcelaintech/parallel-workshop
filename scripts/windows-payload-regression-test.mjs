import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = mkdtempSync(join(tmpdir(), 'braintrust-payload-'));
const checker = 'scripts/check-windows-payload.mjs';
const version = '1.2.3-rc.1';
function check(message) {
  const result = spawnSync(process.execPath, [checker, '.', version], { cwd: root, encoding: 'utf8' });
  if (!message) return assert.equal(result.status, 0, result.stderr);
  assert.notEqual(result.status, 0);
  assert(result.stderr.includes(message), result.stderr);
}

try {
  for (const dir of ['scripts', 'distribution/windows', 'local-service/config']) mkdirSync(join(root, dir), { recursive: true });
  for (const file of [checker, 'distribution/windows/install.ps1', 'distribution/windows/stop.ps1']) copyFileSync(file, join(root, file));
  for (const file of ['package.json', 'config/default.json', 'build-proof.json']) {
    writeFileSync(join(root, 'local-service', file), JSON.stringify({ version }));
  }
  const source = join(root, 'distribution/windows/launcher.ps1');
  const staged = join(root, 'launcher.ps1');
  const good = readFileSync('distribution/windows/launcher.ps1');
  writeFileSync(source, good);
  writeFileSync(staged, good);
  check();
  writeFileSync(source, good.subarray(3));
  check('launcher.ps1 lacks UTF-8 BOM');
  writeFileSync(source, good);
  writeFileSync(staged, good.subarray(3));
  check('Staged launcher.ps1 differs');
  writeFileSync(staged, good);
  writeFileSync(join(root, 'local-service/build-proof.json'), JSON.stringify({ version: '1.2.2' }));
  check('build-proof.json version mismatch');
  console.log('Blocked missing BOM, stale staged launcher and incorrect build version');
} finally {
  rmSync(root, { recursive: true, force: true });
}
