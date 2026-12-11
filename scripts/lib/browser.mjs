import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';

/** Chrome used by the browser checks; override with the CHROME_PATH environment variable. */
export const CHROME_PATH = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/** Chrome writes the debugging port it picked (port 0 = random) into the profile folder. */
async function readDebuggingPort(profile) {
  const file = path.join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 100; i++) {
    try {
      const port = Number(fs.readFileSync(file, 'utf8').split('\n')[0]);
      if (port) return port;
    } catch {
      // Not written yet, or still locked by Chrome on Windows: try again.
    }
    await sleep(100);
  }
  throw new Error(`Chrome did not start (${CHROME_PATH})`);
}

/**
 * Starts the Vite dev server on 127.0.0.1:8097 and a headless Chrome with a throwaway profile,
 * then runs `check` with Chrome DevTools Protocol helpers. Everything is cleaned up afterwards.
 */
export async function withBrowser(check) {
  const server = await createServer({ server: { host: '127.0.0.1', port: 8097, strictPort: true, open: false } });
  await server.listen();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'dmfas-browser-check-'));
  // A random debugging port (not a fixed, guessable one) that only listens on localhost.
  const chrome = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--remote-debugging-address=127.0.0.1',
      '--remote-debugging-port=0',
      `--user-data-dir=${profile}`,
      'about:blank'
    ],
    { windowsHide: true, stdio: 'ignore' }
  );
  let ws;
  try {
    const port = await readDebuggingPort(profile);
    let tabs;
    for (let i = 0; i < 60 && !tabs; i++) {
      try {
        tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      } catch {
        await sleep(100);
      }
    }
    if (!tabs) throw new Error('Chrome did not answer');
    ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      ws.onopen = resolve;
      ws.onerror = reject;
    });
    let id = 0;
    const pending = new Map();
    const errors = [];
    ws.onmessage = event => {
      const message = JSON.parse(event.data);
      if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
      if (!message.id) return;
      const request = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) request.reject(message.error);
      else request.resolve(message.result);
    };
    const call = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const n = ++id;
        pending.set(n, { resolve, reject });
        ws.send(JSON.stringify({ id: n, method, params }));
      });
    const evaluate = async expression => {
      const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw Error(JSON.stringify(result.exceptionDetails));
      return result.result.value;
    };
    const wait = async expression => {
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`!!(${expression})`)) return;
        await sleep(100);
      }
      throw Error(`Timed out: ${expression}`);
    };
    await check({ call, evaluate, wait, sleep, errors });
  } finally {
    ws?.close();
    chrome.kill();
    await server.close();
    await sleep(200);
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch {
      // Chrome can hold files briefly after exiting on Windows; the OS temp cleanup removes leftovers.
    }
  }
}
