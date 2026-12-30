// Reads the public history of the projects in src/work.ts and writes src/work/history.json.
// The page asks GitHub for anything newer by itself; this is what it starts from.
// Usage: npm run work
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const owner = 'SahanPramuditha-Dev';
const repos = [...readFileSync('src/work.ts', 'utf8').matchAll(/repos: \[([^\]]+)\]/g)].flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((r) => r[1]));
// Copies that are already on this computer can be used with WORK_COPIES=folder
const folder = process.env.WORK_COPIES ?? mkdtempSync(join(tmpdir(), 'work-'));
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
const history = {};
for (const repo of repos) {
  const at = join(folder, repo);
  if (!existsSync(at)) git('clone', '-q', '--filter=tree:0', '--no-checkout', `https://github.com/${owner}/${repo}`, at);
  // Commits by Sahan on any branch, newest first. The same words twice within two days are one piece of work that was merged.
  const all = git('-C', at, 'log', '--all', '--date-order', '--no-merges', '--author=Sahan', '--date=unix', '--format=%h%x09%cd%x09%s').trim().split('\n').filter(Boolean).map((line) => line.split('\t'));
  const seen = new Map();
  const commits = all.filter(([, time, words]) => {
    const key = words.replace(/\s*\(#\d+\)$/, '');
    const again = Math.abs((seen.get(key) ?? 0) - time) < 172800;
    seen.set(key, Number(time));
    return !again;
  }).sort((a, b) => b[1] - a[1]);
  history[repo] = {
    commits: commits.length,
    /** The day of every commit, counted from 1 January 1970. */
    days: Object.entries(Object.groupBy(commits, (c) => Math.floor((c[1] * 1 + 19800) / 86400))).map(([day, c]) => [Number(day), c.length]),
    latest: commits.slice(0, 4).map(([sha, time, words]) => ({ sha, time: Number(time) * 1000, words })),
  };
}
if (!process.env.WORK_COPIES) rmSync(folder, { recursive: true, force: true });
writeFileSync('src/work/history.json', JSON.stringify({ taken: Date.now(), history }, null, 1) + '\n');
console.log(`Wrote the history of ${repos.length} repositories`);
