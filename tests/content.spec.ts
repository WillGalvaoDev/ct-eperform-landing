import { expect, test, type Page } from '@playwright/test';

function heroSection(page: Page) {
  return page.locator('main > section').filter({ has: page.getByRole('heading', { level: 1 }) });
}

test('vídeo do hero toca automaticamente sem som e pode ser pausado e retomado', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const hero = heroSection(page);
  const video = hero.locator('video');

  await expect(video).toBeVisible();
  await expect(video).toHaveJSProperty('autoplay', true);
  await expect(video).toHaveJSProperty('muted', true);
  await expect(video).toHaveJSProperty('loop', true);
  await expect(video).toHaveJSProperty('playsInline', true);
  await expect(video).toHaveAttribute('poster', /^\/[^/]/);
  await expect(video).toHaveJSProperty('paused', false);
  await expect.poll(() => video.evaluate(element => (element as HTMLVideoElement).currentTime)).toBeGreaterThan(0);

  await hero.getByRole('button', { name: /^pausar vídeo$/i }).click();
  await expect(video).toHaveJSProperty('paused', true);
  await hero.getByRole('button', { name: /^reproduzir vídeo$/i }).press('Enter');
  await expect(video).toHaveJSProperty('paused', false);
  await expect(hero.getByRole('button', { name: /^pausar vídeo$/i })).toBeVisible();
});

test('hero com preferência por movimento reduzido mostra o pôster e dispensa o vídeo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const videoRequests: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'media' || /\.(?:webm|mp4)$/i.test(new URL(request.url()).pathname)) {
      videoRequests.push(request.url());
    }
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const hero = heroSection(page);
  const poster = hero.locator('img');
  await expect(poster).toBeVisible();
  await expect(poster).toHaveAttribute('src', /^\/[^/]/);
  await expect.poll(() => poster.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(hero.locator('video')).toHaveCount(0);
  await expect(hero.getByRole('button', { name: /^(pausar|reproduzir) vídeo$/i })).toHaveCount(0);
  expect(videoRequests).toEqual([]);
});

test('imagens são servidas pelo site sem solicitações ao Unsplash', async ({ page }) => {
  const unsplashRequests: string[] = [];
  page.on('request', request => {
    const hostname = new URL(request.url()).hostname;
    if (hostname === 'unsplash.com' || hostname.endsWith('.unsplash.com')) {
      unsplashRequests.push(request.url());
    }
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const images = page.locator('main img');
  await expect(images.first()).toBeAttached();
  const pageOrigin = new URL(page.url()).origin;
  const imageSources = await images.evaluateAll(nodes => nodes.map(node => (node as HTMLImageElement).src));
  for (const source of imageSources) {
    expect(new URL(source).origin, source).toBe(pageOrigin);
  }
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  expect(unsplashRequests).toEqual([]);
});

test('revisão preserva os cinco serviços e os três ambientes e remove relatos fictícios', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const hero = heroSection(page);
  await expect(hero.getByRole('heading', { level: 1 })).toHaveAccessibleName('A CIÊNCIA DO MOVIMENTO');
  await expect(hero.getByText('FORÇA, CONDICIONAMENTO E PREPARAÇÃO ESPORTIVA', { exact: true })).toBeVisible();
  await expect(page.locator('#servicos').getByRole('heading', { level: 3 })).toHaveText([
    'Treinamento de Força e Condicionamento',
    'Futebol Funcional e Preparação Esportiva',
    'Condicionamento Funcional',
    'Avaliação Biomecânica e Análise de Movimento',
    'Retorno ao Treino e Prevenção de Lesões',
  ]);
  await expect(page.locator('#estrutura').getByRole('heading', { level: 3 })).toHaveText([
    'Pista sintética',
    'Pesos livres e racks',
    'Mobilidade e recuperação',
  ]);
  await expect(page.getByText(/Gabriel Mendonça|Mariana Alencar|Lucas Silveira/i)).toHaveCount(0);
  await expect(page.getByText(/prova social real|relatos de quem treina aqui/i)).toHaveCount(0);
});

test('R7 preserva exatamente as fotos existentes nas seções que já tinham mídia', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const services = Array.from({ length: 5 }, (_, index) => `/images/content/service-${index + 1}-1280.webp`);
  const facilities = Array.from({ length: 3 }, (_, index) => `/images/content/facility-${index + 1}-1280.webp`);
  const servicePhotos = page.locator('#servicos img');
  const facilityPhotos = page.locator('#estrutura img[src^="/images/content/facility-"]');
  await expect(servicePhotos).toHaveCount(services.length);
  await expect(facilityPhotos).toHaveCount(facilities.length);
  expect(await servicePhotos.evaluateAll(images => images.map(image => image.getAttribute('src')))).toEqual(services);
  expect(await facilityPhotos.evaluateAll(images => images.map(image => image.getAttribute('src')))).toEqual(facilities);
  await expect(page.locator('#equipe img')).toHaveCount(1);
  await expect(page.locator('#equipe img')).toHaveAttribute('src', '/images/content/team-1280.webp');
  const hero = heroSection(page);
  await expect(hero.locator('img')).toHaveAttribute('src', '/images/content/hero-poster.webp');
  await expect(hero.locator('video')).toHaveAttribute('poster', '/images/content/hero-poster.webp');
  await expect(hero.locator('video')).toHaveAttribute('src', '/video/hero.mp4');
});

test('R7 adiciona imagens ilustrativas locais nos seis novos espaços', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const audience = page.locator('#publico');
  const pictures = [
    { section: audience, fileName: 'audience-athlete' },
    { section: audience, fileName: 'audience-active' },
    { section: audience, fileName: 'audience-recovery' },
    { section: page.locator('#estrutura'), fileName: 'facility-overview' },
    { section: page.locator('main > section').last(), fileName: 'cta-gym' },
  ];
  const illustrations = page.locator('main img[src^="/images/redesign/"]');
  await expect(illustrations).toHaveCount(pictures.length);
  for (const { section, fileName } of pictures) {
    const illustration = section.locator(`img[src="/images/redesign/${fileName}.webp"]`);
    await expect(illustration).toHaveCount(1);
    await expect(illustration).toBeVisible();
  }

  const backgrounds = page.locator('#posicionamento *');
  const showsKettlebell = (page.viewportSize()?.width ?? 0) >= 1024;
  await expect.poll(() => backgrounds.evaluateAll(elements => elements.some(element =>
    getComputedStyle(element).backgroundImage.includes('/images/redesign/kettlebell.webp'),
  ))).toBe(showsKettlebell);
});
