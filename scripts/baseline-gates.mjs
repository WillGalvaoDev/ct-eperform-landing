export function evaluateBaseline({ observations, medians, runs }) {
  const failures = [];
  if (JSON.stringify(observations.map(o => o.width).sort((a, b) => a - b)) !== '[360,390,768,1024,1440]') failures.push('Exactly 360/390/768/1024/1440px required');
  for (const o of observations) {
    const { layout: l, reducedMotion: r } = o;
    const fail = condition => failures.push(`${o.width}px: ${condition}`);
    if (o.errors.length || o.requestsFailed.length || o.badResponses.length) fail('console/network errors');
    if (l.scrollWidth > o.width) fail('horizontal overflow');
    if (l.smallTargets.length) fail(`${l.smallTargets.length} targets below 44px`);
    if (l.firstViewportWords.length > 25) fail(`${l.firstViewportWords.length} first-viewport words exceeds 25`);
    if (l.heroCTAHeight < 52 || l.heroLinkCount !== 1) fail('hero CTA constraints');
    if (o.width >= 1024 && l.heroHeadingWidth < o.width * 0.3) fail('hero heading below 30% viewport width');
    if (!l.heroImageCoversSection || l.images.some(i => !i.loaded)) fail('hero coverage/image loading');
    if (l.normalImageAnimation === 'none' && !l.videoPlaying) fail('normal hero motion missing');
    const atRest = ['none', 'matrix(1,0,0,1,0,0)'].includes(r.imageTransform.replaceAll(' ', ''));
    if (r.headingOpacity !== '1' || r.imageAnimation !== 'none' || !atRest || r.videoCount > 0) fail('reduced motion not legible/at rest');
  }
  for (const profile of ['mobile', 'desktop']) {
    const metrics = ['performance', 'accessibility', 'lcp', 'cls', 'tbt'];
    const valid = runs.filter(r => r.profile === profile && !r.error && !r.runtimeError && metrics.every(key => Number.isFinite(r[key])));
    const m = medians[profile];
    if (valid.length !== 3 || !m || metrics.some(key => !Number.isFinite(m[key]))) {
      failures.push(`${profile}: need 3 valid runs and finite metrics`);
      continue;
    }
    if (m.performance < 90) failures.push(`${profile}: Performance ${m.performance} <90 (target 95)`);
    if (m.accessibility < 100) failures.push(`${profile}: Accessibility ${m.accessibility} <100`);
    if (m.lcp >= 2500) failures.push(`${profile}: LCP ${m.lcp} >=2500ms`);
    if (m.cls >= 0.05) failures.push(`${profile}: CLS ${m.cls} >=0.05`);
  }
  return { automatedGatesPassed: failures.length === 0, failures, manualVisualReviewRequired: true };
}
