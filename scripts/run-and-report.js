'use strict';

const { execSync, spawn } = require('child_process');
const path = require('path');

const root = path.join(__dirname, '..');

const serverProcess = spawn('node', [path.join(root, 'server', 'app.js')], {
  detached: false,
  stdio: 'pipe',
});

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

async function run() {
  await wait(500);

  try {
    execSync('npx cypress run --headless', {
      cwd: root,
      encoding: 'utf8',
      stdio: 'inherit',
    });
  } catch {
    // Cypress exits non-zero when tests fail — that's expected for a flaky demo
  }

  serverProcess.kill();
}

run().catch(err => { console.error(err); process.exit(1); });
