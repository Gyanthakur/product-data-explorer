/**
 * Minimal runner that calls your crawler scripts.
 * Replace or extend this to import/execute Crawlee code directly.
 *
 * Example approaches:
 * - spawn a child process that runs `node ../../crawler/index.js --url=...`
 * - require the crawler package and call exported functions
 *
 * Here we demonstrate a minimal child_process spawn that runs a script
 * at ../crawler/run-scraper.js — you should implement that script in the crawler/ folder.
 */

import { spawn } from 'child_process';
import path from 'path';

export async function runCrawleeRunner({ url, type }: { url: string; type: string }) {
  return new Promise((resolve, reject) => {
    const runnerScript = path.resolve(__dirname, '../../crawler/run-scraper.mjs'); // example ESM script
    const child = spawn('node', [runnerScript, '--url', url, '--type', type], {
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env },
    });

    let out = '';
    let err = '';

    child.stdout.on('data', (d) => {
      out += d.toString();
      process.stdout.write(d);
    });
    child.stderr.on('data', (d) => {
      err += d.toString();
      process.stderr.write(d);
    });

    child.on('close', (code) => {
      if (code === 0) {
        try {
          // runner should print JSON object as last line; try parse
          const parsed = out.trim() ? JSON.parse(out.trim().split('\n').slice(-1)[0]) : { ok: true };
          resolve(parsed);
        } catch (parseErr) {
          // if no JSON, resolve with raw output
          resolve({ output: out });
        }
      } else {
        reject(new Error(`Crawler runner exited with code ${code} - ${err}`));
      }
    });
  });
}
