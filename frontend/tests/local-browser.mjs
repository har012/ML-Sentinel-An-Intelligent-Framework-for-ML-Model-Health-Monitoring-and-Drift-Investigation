import { spawn } from 'node:child_process';
import { mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium } from 'playwright-core';

export async function startBrowser(executable) {
  const tempRoot = await realpath(tmpdir());
  const profile = await mkdtemp(path.join(tempRoot, 'ml-sentinel-browser-'));
  // Keep Chrome's child processes independent of the terminal's output pipes on Windows.
  const child = spawn(
    executable,
    [
      '--headless=new',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-mode',
      '--disable-gpu-shader-disk-cache',
      '--remote-debugging-address=127.0.0.1',
      '--remote-debugging-port=0',
      '--user-data-dir=' + profile,
      'about:blank',
    ],
    { stdio: 'ignore', windowsHide: true },
  );
  let exited = false;
  const exit = new Promise((resolve) => {
    const finish = () => {
      exited = true;
      resolve();
    };
    child.once('exit', finish);
    child.once('error', finish);
  });
  let browser;
  async function close() {
    const fallback = setTimeout(() => {
      if (!exited) child.kill('SIGKILL');
    }, 3000);
    try {
      if (browser?.isConnected()) {
        const session = await browser.newBrowserCDPSession().catch(() => null);
        if (session) await session.send('Browser.close').catch(() => {});
      } else if (!exited) child.kill();
      await exit;
    } finally {
      clearTimeout(fallback);
      if (
        path.dirname(profile) === tempRoot &&
        path.basename(profile).startsWith('ml-sentinel-browser-')
      ) {
        // Windows can keep a GPU cache file open briefly after the browser exits.
        // Retry the whole profile so retries do not multiply at each directory depth.
        for (let attempt = 0; attempt < 3; attempt++) {
          try {
            await rm(profile, { recursive: true, force: true, maxRetries: 0 });
            break;
          } catch (error) {
            if (!['EBUSY', 'EPERM', 'ENOTEMPTY', 'EACCES'].includes(error.code)) throw error;
            if (attempt === 2) console.warn('Temporary browser profile is still in use:', profile);
            else await delay(350);
          }
        }
      }
    }
  }
  try {
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline && !exited) {
      const portFile = await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8').catch(
        () => null,
      );
      const port = Number(portFile?.split(/\r?\n/)[0]);
      if (port > 0) {
        browser = await chromium.connectOverCDP('http://127.0.0.1:' + port, { timeout: 15000 });
        return { browser, close };
      }
      await delay(100);
    }
    throw new Error('The test browser did not start its local connection.');
  } catch (error) {
    await close();
    throw error;
  }
}
