import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { startBuildServer } from './serve-build.mjs';
import { evaluateBaseline } from './baseline-gates.mjs';

const run = promisify(execFile);
const output = resolve('artifacts/baseline');
const lighthouseChromePath = process.env.CHROME_PATH || chromium.executablePath();
await mkdir(output, { recursive: true });
const sha = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const lockSha256 = createHash('sha256').update(await readFile('package-lock.json')).digest('hex');
const hash = data => createHash('sha256').update(data).digest('hex');
async function manifest(directory) {
  const entries = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) entries.push(...await manifest(path));
    else if (entry.isFile()) entries.push({ path, sha256: hash(await readFile(path)) });
  }
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}
const distManifest = await manifest('dist');
const validationManifest = [...await manifest('scripts'), ...await manifest('tests')];
for (const path of ['package.json', 'package-lock.json', 'playwright.config.ts', 'tsconfig.tests.json', '.github/workflows/validate.yml']) {
  validationManifest.push({ path, sha256: hash(await readFile(path)) });
}
const trackedDiffSha256 = hash(execFileSync('git', ['diff', '--binary', 'HEAD']));
const server = await startBuildServer();
const url = 'http://127.0.0.1:4173/';
const observations = [];
const runs = [];
let browser;
let failed;

try {
  browser = await chromium.launch();
  const browserVersion = browser.version();
  for (const width of [360, 390, 768, 1024, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: width < 768 ? 844 : 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const errors = [];
    const requestsFailed = [];
    const badResponses = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('requestfailed', req => requestsFailed.push({ url: req.url(), error: req.failure()?.errorText }));
    page.on('response', res => { if (res.status() >= 400) badResponses.push({ url: res.url(), status: res.status() }); });
    await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
    await page.evaluate(() => document.fonts.ready);
    // Scroll section by section to exercise native lazy loading before the full-page capture.
    for (const section of await page.locator('main section').all()) {
      await section.scrollIntoViewIfNeeded();
      await section.locator('img').evaluateAll(images => Promise.all(images.map(img => img.decode().catch(() => undefined))));
      if (await section.locator('iframe').count()) {
        // A tall contact section can leave the lazy map partly outside the viewport.
        // Exercise the map itself before requiring its rendered controls and tiles.
        await section.locator('iframe').scrollIntoViewIfNeeded();
        await page.frameLocator('iframe').getByText('Abrir no Maps', { exact: true }).waitFor({ timeout: 30_000 });
        const mapFrame = page.frames().find(frame => frame.url().includes('google.com/maps/embed'));
        if (!mapFrame) throw new Error('Google Maps frame did not load');
        await mapFrame.waitForLoadState('networkidle', { timeout: 30_000 });
        await mapFrame.waitForFunction(() => {
          const tiles = [...document.images].filter(image => image.src.includes('/maps/vt?'));
          return tiles.length >= 4 && tiles.every(image => image.complete && image.naturalWidth > 0);
        });
        await section.locator('iframe').screenshot({ path: `${output}/${width}-map.png` });
      }
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForFunction(() => !document.querySelector('header button')?.classList.contains('xl:hidden'));
    await page.waitForFunction(() => {
      const video = document.querySelector('main section video');
      return !video || (!video.paused && video.currentTime > 0);
    });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const layout = await page.evaluate(() => {
      const hero = document.querySelector('main section');
      const heading = hero.querySelector('h1');
      const cta = hero.querySelector('a');
      const image = hero.querySelector('img');
      const imageRect = image.getBoundingClientRect();
      const heroRect = hero.getBoundingClientRect();
      const words = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent.trim() || ['SCRIPT', 'STYLE'].includes(node.parentElement.tagName)) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        if ([...range.getClientRects()].some(r => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth)) {
          words.push(...node.textContent.trim().split(/\s+/).filter(token => /[\p{L}\p{N}]/u.test(token)));
        }
      }
      const visibleTargets = [...document.querySelectorAll('a,button')].filter(el => el.getClientRects().length);
      return {
        viewport: { width: innerWidth, height: innerHeight },
        scrollWidth: document.documentElement.scrollWidth,
        heroHeadingWidth: heading.getBoundingClientRect().width,
        heroCTAHeight: cta.getBoundingClientRect().height,
        heroLinkCount: hero.querySelectorAll('a').length,
        normalImageAnimation: getComputedStyle(image).animationName,
        videoPlaying: Boolean(hero.querySelector('video') && !hero.querySelector('video').paused && hero.querySelector('video').currentTime > 0),
        heroImageCoversSection: imageRect.left <= heroRect.left && imageRect.top <= heroRect.top && imageRect.right >= heroRect.right && imageRect.bottom >= heroRect.bottom,
        firstViewportWords: words,
        smallTargets: visibleTargets.map(el => ({ text: (el.textContent || el.getAttribute('aria-label') || '').trim(), width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })).filter(el => el.width < 44 || el.height < 44),
        images: [...document.images].map(img => ({ src: img.currentSrc, loaded: img.complete && img.naturalWidth > 0 })),
      };
    });
    await page.screenshot({ path: `${output}/${width}-viewport.png` });
    await page.screenshot({ path: `${output}/${width}-full.png`, fullPage: true });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('main section video').waitFor({ state: 'detached' });
    const reducedMotion = await page.locator('main section').first().evaluate(hero => ({
      headingOpacity: getComputedStyle(hero.querySelector('h1')).opacity,
      imageAnimation: getComputedStyle(hero.querySelector('img')).animationName,
      imageTransform: getComputedStyle(hero.querySelector('img')).transform,
      videoCount: hero.querySelectorAll('video').length,
    }));
    observations.push({ width, errors, requestsFailed, badResponses, layout, reducedMotion });
    await context.close();
    console.log(`Visual captured: ${width}px`);
  }
  await browser.close();
  browser = undefined;

  for (const profile of ['mobile', 'desktop']) {
    for (let iteration = 1; iteration <= 3; iteration++) {
      const reportPath = `${output}/${profile}-${iteration}.json`;
      const desktop = profile === 'desktop';
      const args = [resolve('node_modules/lighthouse/cli/index.js'), url,
        '--output=json', `--output-path=${reportPath}`, '--chrome-flags=--headless=new',
        '--only-categories=performance,accessibility,best-practices,seo',
        ...(desktop ? ['--preset=desktop'] : []),
        `--screenEmulation.width=${desktop ? 1440 : 390}`, `--screenEmulation.height=${desktop ? 900 : 844}`,
        `--screenEmulation.deviceScaleFactor=${desktop ? 1 : 3}`,
      ];
      try {
        const { stdout, stderr } = await run(process.execPath, args, {
          env: { ...process.env, CHROME_PATH: lighthouseChromePath }, timeout: 120_000, maxBuffer: 4 * 1024 * 1024,
        });
        await writeFile(`${output}/${profile}-${iteration}.log.txt`, stdout + stderr);
        const report = JSON.parse(await readFile(reportPath, 'utf8'));
        const result = { profile, iteration, performance: report.categories.performance.score * 100,
          accessibility: report.categories.accessibility.score * 100,
          lcp: report.audits['largest-contentful-paint'].numericValue,
          cls: report.audits['cumulative-layout-shift'].numericValue,
          tbt: report.audits['total-blocking-time'].numericValue,
          hostUserAgent: report.environment?.hostUserAgent ?? null,
          runtimeError: report.runtimeError || null,
          failedAudits: Object.entries(report.audits).filter(([, a]) => a.score !== null && a.score < 1).map(([id, a]) => ({ id, title: a.title, score: a.score })),
        };
        runs.push(result);
        console.log(`Lighthouse ${profile} ${iteration}/3: perf=${result.performance}, a11y=${result.accessibility}, LCP=${Math.round(result.lcp)}ms, CLS=${result.cls}`);
      } catch (error) {
        runs.push({ profile, iteration, error: error.message });
        await writeFile(`${output}/${profile}-${iteration}.log.txt`, `${error.stdout || ''}${error.stderr || ''}\n${error.message}`);
      }
    }
  }
  const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];
  const medians = {};
  for (const profile of ['mobile', 'desktop']) {
    const valid = runs.filter(r => r.profile === profile && !r.error && !r.runtimeError);
    if (valid.length !== 3) { medians[profile] = { error: 'Need exactly 3 successful runs' }; continue; }
    medians[profile] = Object.fromEntries(['performance', 'accessibility', 'lcp', 'cls', 'tbt'].map(key => [key, median(valid.map(r => r[key]))]));
  }
  const evaluation = evaluateBaseline({ observations, runs, medians });
  failed = !evaluation.automatedGatesPassed;
  await writeFile(`${output}/summary.json`, JSON.stringify({ date: new Date().toISOString(), sha, lockSha256,
    node: process.version, browserVersion, lighthouse: '13.6.0', url, distManifest, validationManifest, trackedDiffSha256,
    lighthouseBrowserSource: process.env.CHROME_PATH ? 'CHROME_PATH' : 'Playwright Chromium',
    limitations: 'Local static server with negotiated gzip for text, no field INP. Screenshots DPR1; Lighthouse mobile DPR3. New browser/Lighthouse versions differ from historical report. No prior approved visual golden.',
    observations, runs, medians, ...evaluation }, null, 2));
  console.log(JSON.stringify({ medians, automatedGatesPassed: !failed }));
} finally {
  if (browser) await browser.close();
  await new Promise(ok => server.close(ok));
}
process.exitCode = failed ? 1 : 0;
