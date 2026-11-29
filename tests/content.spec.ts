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
