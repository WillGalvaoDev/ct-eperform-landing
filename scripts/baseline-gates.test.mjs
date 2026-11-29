import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateBaseline } from './baseline-gates.mjs';

function fixture() {
  return {
    observations: [360, 390, 768, 1024, 1440].map(width => ({ width, errors: [], requestsFailed: [], badResponses: [],
      layout: { scrollWidth: width, smallTargets: [], firstViewportWords: ['Title'], heroCTAHeight: 52, heroLinkCount: 1, heroHeadingWidth: width / 2,
        heroImageCoversSection: true, images: [{ loaded: true }], normalImageAnimation: 'zoom' },
      reducedMotion: { headingOpacity: '1', imageAnimation: 'none', imageTransform: 'matrix(1, 0, 0, 1, 0, 0)' } })),
    medians: Object.fromEntries(['mobile', 'desktop'].map(p => [p, { performance: 95, accessibility: 100, lcp: 2499, cls: 0.049, tbt: 0 }])),
    runs: ['mobile', 'desktop'].flatMap(profile => [1, 2, 3].map(iteration => ({ profile, iteration, performance: 95, accessibility: 100, lcp: 2499, cls: 0.049, tbt: 0 }))),
  };
}

test('identity transform is at rest; 95 passes but does not waive manual review', () => {
  assert.deepEqual(evaluateBaseline(fixture()), { automatedGatesPassed: true, failures: [], manualVisualReviewRequired: true });
});

test('performance threshold, missing data and visual failures cannot turn green', () => {
  for (const mutate of [
    s => { s.medians.mobile.performance = 89; },
    s => { s.medians.desktop.lcp = undefined; },
    s => { s.runs.pop(); },
    s => { s.runs[0].lcp = undefined; },
    s => { s.observations[0].width = 320; },
    s => { s.observations[0].layout.smallTargets.push({ height: 20 }); },
    s => { s.observations[0].reducedMotion.imageTransform = 'matrix(1.1,0,0,1.1,0,0)'; },
    s => { s.observations[0].layout.firstViewportWords = Array(26).fill('word'); },
  ]) {
    const summary = fixture(); mutate(summary);
    assert.equal(evaluateBaseline(summary).automatedGatesPassed, false);
  }
});

test('approved visual exception accepts 90 to 95, but motion remains required', () => {
  const summary = fixture();
  summary.medians.mobile.performance = 90;
  summary.observations[0].layout.normalImageAnimation = 'none';
  summary.observations[0].layout.videoPlaying = true;
  assert.equal(evaluateBaseline(summary).automatedGatesPassed, true);
  summary.observations[0].layout.videoPlaying = false;
  assert.equal(evaluateBaseline(summary).automatedGatesPassed, false);
});
