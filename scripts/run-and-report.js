'use strict';

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const reportsDir = path.join(root, 'reports');
fs.mkdirSync(reportsDir, { recursive: true });

const serverProcess = spawn('node', [path.join(root, 'server', 'app.js')], {
  detached: false,
  stdio: 'pipe',
});

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

async function run() {
  await wait(500);

  const rawPath = path.join(reportsDir, 'cypress-raw.json');

  try {
    execSync(
      `npx cypress run --headless --reporter json --reporter-options "output=${rawPath}" 2>&1`,
      { cwd: root, encoding: 'utf8', stdio: 'inherit' }
    );
  } catch {
    // Cypress exits non-zero on test failures — continue to parse report
  }

  serverProcess.kill();

  let raw = { results: [] };
  if (fs.existsSync(rawPath)) {
    try { raw = JSON.parse(fs.readFileSync(rawPath, 'utf8')); } catch { /* ignore */ }
  }

  const tests = [];
  for (const suite of raw.results || []) {
    for (const t of suite.tests || []) {
      tests.push({
        name: t.fullTitle || t.title,
        status: t.pass ? 'passed' : 'failed',
        duration: t.duration || 0,
        passRate: t.pass ? 1.0 : 0.0,
      });
    }
  }

  const report = {
    framework: 'cypress',
    timestamp: new Date().toISOString(),
    total: tests.length,
    passed: tests.filter(t => t.status === 'passed').length,
    failed: tests.filter(t => t.status === 'failed').length,
    tests,
  };

  fs.writeFileSync(path.join(reportsDir, 'test-results.json'), JSON.stringify(report, null, 2));
  console.log('Report written to reports/test-results.json');
  console.log(`  Total: ${report.total}, Passed: ${report.passed}, Failed: ${report.failed}`);
}

run().catch(err => { console.error(err); process.exit(1); });
