// Run before NSIS, both for test builds and for stable releases.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../distribution/windows/', import.meta.url));
const [stage, version] = process.argv.slice(2);
for (const name of ['launcher.ps1', 'install.ps1', 'stop.ps1']) {
  const bytes = readFileSync(join(source, name));
  assert.equal(bytes.subarray(0, 3).toString('hex'), 'efbbbf', name + ' lacks UTF-8 BOM');
  new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}
if (stage) {
  assert(readFileSync(join(stage, 'launcher.ps1')).equals(readFileSync(join(source, 'launcher.ps1'))),
    'Staged launcher.ps1 differs from this checkout');
  for (const name of ['package.json', 'config/default.json', 'build-proof.json']) {
    const data = JSON.parse(readFileSync(join(stage, 'local-service', name)));
    assert.equal(data.version, version, name + ' version mismatch');
  }
}
console.log('Windows distribution scripts and payload checks passed');
