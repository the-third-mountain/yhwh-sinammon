const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '../../..');
let cached;

function elRoot() {
  if (cached) return cached;
  let directory = process.env.YHWH_EL_SOURCE;
  if (!directory) {
    const result = spawnSync('yhwh-el', ['--runtime-root'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });
    if (result.status !== 0) throw new Error('Install El with pip install yhwh-el or set YHWH_EL_SOURCE to a built El checkout.');
    directory = result.stdout.trim();
  }
  const resolved = path.resolve(directory);
  if (!fs.existsSync(path.join(resolved, 'src/yhwh-default/app/session.cjs'))) {
    throw new Error(`YHWH El workspace sources are missing in ${resolved}.`);
  }
  cached = resolved;
  return cached;
}

module.exports = { root, elRoot };
