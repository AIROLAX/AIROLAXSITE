/**
 * Vercel install: npm install (videos ship compressed in public/m/, not via LFS).
 */
import { spawnSync } from 'child_process';

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  return r.status ?? 1;
}

// Videos ship as compressed copies in public/m/ (served via vercel.json rewrites).
// Skipping `git lfs pull` keeps builds fast and off the GitHub LFS bandwidth quota.

console.log('→ npm install');
const npmStatus = run('npm', ['install']);
process.exit(npmStatus);
