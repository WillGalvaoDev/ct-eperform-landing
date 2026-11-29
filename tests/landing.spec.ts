import { expect, test, type Locator, type Page } from '@playwright/test';

const sectionFragments = [
  '#posicionamento', '#metodologia', '#servicos', '#estrutura', '#equipe', '#contato',
];
const strengthTraining = 'Treinamento de Força e Condicionamento';

function serviceDetails(page: Page) {
  // The cards share an accessible button label. The first card is Strength & Conditioning.
  return page.locator('#servicos').getByRole('button', { name: /^ver detalhes$/i }).first();
}

function serviceDialog(page: Page) {
  return page.getByRole('dialog', { name: strengthTraining, exact: true });
}

async function expectWhatsAppLink(link: Locator) {
  await expect(link).toHaveAttribute('href', /^https:\/\/wa\.me\/5519995971292\?/);
  await expect(link).toHaveAttribute('target', '_blank');
  const rel = (await link.getAttribute('rel'))?.split(/\s+/);
  expect(rel).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  const destination = new URL((await link.getAttribute('href')) ?? '');
  expect(destination.searchParams.get('text')).toContain('agendar uma avaliação física');
}

test.beforeEach(async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
});

test('menu inicial fecha com Escape e ao navegar até uma seção', async ({ page }) => {
  const header = page.getByRole('banner');
  const openMenu = header.getByRole('button', { name: 'Abrir Menu', exact: true });
  const closeMenu = header.getByRole('button', { name: 'Fechar Menu', exact: true });
  const navigation = header.locator('nav:visible');
  await expect(openMenu).toHaveAttribute('aria-expanded', 'false');
  await expect(navigation).toHaveCount(0);
  await openMenu.click();
  await expect(closeMenu).toHaveAttribute('aria-expanded', 'true');
  await expect(navigation).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(openMenu).toHaveAttribute('aria-expanded', 'false');
  await expect(navigation).toHaveCount(0);
  await openMenu.click();
  const navLinks = navigation.getByRole('link');
  await expect(navLinks).toHaveCount(sectionFragments.length);
  expect(await navLinks.evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(sectionFragments);
  await navigation.getByRole('link', { name: /^metodologia$/i }).click();
  await expect(page).toHaveURL(/#metodologia$/);
  await expect(page.locator('#metodologia').getByRole('heading', { level: 2 })).toBeInViewport();
  if ((page.viewportSize()?.width ?? 0) >= 1280) {
    await expect(navigation).toBeVisible();
    await expect(openMenu).toBeHidden();
  } else {
    await expect(openMenu).toHaveAttribute('aria-expanded', 'false');
    await expect(navigation).toHaveCount(0);
  }
});

test('rolagem preserva um único menu no desktop e revela o CTA flutuante após o hero no mobile', async ({ page }) => {
  if ((page.viewportSize()?.width ?? 0) >= 1280) {
    const header = page.getByRole('banner');
    const openMenu = header.getByRole('button', { name: 'Abrir Menu', exact: true });
    const closeMenu = header.getByRole('button', { name: 'Fechar Menu', exact: true });
    const desktopNav = header.getByRole('navigation', { name: 'Navegação Principal', exact: true });
    const visibleNavs = header.locator('nav:visible');
    const headerCTA = header.getByRole('link', { name: 'Agendar Avaliação', exact: true });

    await openMenu.click();
    await expect(headerCTA).toBeHidden();
    await page.evaluate(() => window.scrollTo({ top: 100, behavior: 'instant' }));
    await expect(headerCTA).toBeVisible();
    await expect(visibleNavs).toHaveCount(1);
    await expect(desktopNav).toBeHidden();
    await expect(closeMenu).toHaveAttribute('aria-expanded', 'true');
    await expect(closeMenu.locator('svg')).toBeVisible();
    await expect(closeMenu).toBeInViewport();

    await closeMenu.click();
    await expect(desktopNav).toBeVisible();
    await expect(visibleNavs).toHaveCount(1);
    await expect(openMenu).toBeHidden();

    await page.setViewportSize({ width: 1279, height: 900 });
    await expect(visibleNavs).toHaveCount(0);
    await expect(openMenu).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(desktopNav).toBeVisible();
    await expect(visibleNavs).toHaveCount(1);
    await expect(openMenu).toBeHidden();
  } else {
    const hero = page.locator('main > section').filter({ has: page.getByRole('heading', { level: 1 }) });
    const floatingCTA = page.getByRole('link', {
      name: 'Agendar avaliação via WhatsApp', exact: true, includeHidden: true,
    });
    await expect(hero).toBeInViewport();
    await expect(floatingCTA).toBeHidden();

    await hero.evaluate(element => window.scrollTo({
      top: element.getBoundingClientRect().bottom + window.scrollY + 1,
      behavior: 'instant',
    }));
    await expect(hero).not.toBeInViewport();
    await expect(floatingCTA).toBeInViewport();

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(floatingCTA).toBeHidden();
  }
});

test('links internos apontam para seções com IDs únicos', async ({ page }) => {
  const footerLinks = page.getByRole('contentinfo').locator('a[href^="#"]');
  await expect(footerLinks).toHaveCount(sectionFragments.length);
  expect(await footerLinks.evaluateAll(links => links.map(link => link.getAttribute('href')))).toEqual(sectionFragments);

  const anchorLinks = await page.locator('a[href^="#"]:not([href="#"])').evaluateAll(links =>
    links.map(link => link.getAttribute('href') ?? ''),
  );
  for (const fragment of new Set(anchorLinks)) {
    await expect(page.locator(`[id=${JSON.stringify(decodeURIComponent(fragment.slice(1)))}]`)).toHaveCount(1);
  }
});

test('FAQ abre, alterna e fecha respostas com estado e região acessíveis', async ({ page }) => {
  const bookingQuestion = 'Como reservo um horário?';
  const wellhubQuestion = 'Posso utilizar meu plano Wellhub?';
  const booking = page.getByRole('button', { name: /Como reservo um horário\?/ });
  const wellhub = page.getByRole('button', { name: /Posso utilizar meu plano Wellhub\?/ });
  const bookingAnswer = page.getByRole('region', { name: bookingQuestion, exact: true });
  const wellhubAnswer = page.getByRole('region', { name: wellhubQuestion, exact: true });

  await expect(booking).toHaveAttribute('aria-expanded', 'true');
  await expect(bookingAnswer).toBeVisible();
  await expect(bookingAnswer).toContainText('mediante agendamento');
  await expect(booking).toHaveAttribute('aria-controls', /\S+/);
  await expect(bookingAnswer).toHaveAttribute('id', (await booking.getAttribute('aria-controls')) ?? '');
  await expect(wellhub).toHaveAttribute('aria-expanded', 'false');
  await expect(wellhubAnswer).toBeHidden();

  await wellhub.press('Enter');
  await expect(booking).toHaveAttribute('aria-expanded', 'false');
  await expect(bookingAnswer).toBeHidden();
  await expect(wellhub).toHaveAttribute('aria-expanded', 'true');
  await expect(wellhubAnswer).toBeVisible();
  await expect(wellhubAnswer).toContainText('plano Gold');
  await expect(wellhub).toHaveAttribute('aria-controls', /\S+/);
  await expect(wellhubAnswer).toHaveAttribute('id', (await wellhub.getAttribute('aria-controls')) ?? '');

  await wellhub.press('Space');
  await expect(wellhub).toHaveAttribute('aria-expanded', 'false');
  await expect(wellhubAnswer).toBeHidden();
});

test('modal exibe os detalhes da modalidade e fecha com Escape ou pelo botão', async ({ page }) => {
  const trigger = serviceDetails(page);
  const dialog = serviceDialog(page);
  await trigger.click();
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute('aria-modal', 'true');
  await expect(dialog.getByRole('heading', { name: strengthTraining, exact: true })).toBeVisible();
  await expect(dialog.getByRole('heading', { name: /público recomendado/i })).toBeVisible();
  await expect(dialog.getByRole('heading', { name: /principais benefícios/i })).toBeVisible();
  await expect(dialog).toContainText('Progressão de cargas e repetições');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  await trigger.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Fechar Modal', exact: true }).click();
  await expect(dialog).toBeHidden();
});

test.describe('foco no modal', () => {
  test.beforeEach(async ({ page }) => {
    await serviceDetails(page).press('Enter');
    await expect(serviceDialog(page).getByRole('button', { name: 'Fechar Modal', exact: true })).toBeFocused();
  });

  test('Tab circula do último controle ao primeiro dentro do modal', async ({ page }) => {
    const dialog = serviceDialog(page);
    await page.keyboard.press('Tab');
    await expect(dialog.getByRole('button', { name: /^fechar$/i })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dialog.getByRole('link', { name: /^agendar no whatsapp$/i })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(dialog.getByRole('button', { name: 'Fechar Modal', exact: true })).toBeFocused();
  });

  test('Shift+Tab circula do primeiro controle ao último dentro do modal', async ({ page }) => {
    await page.keyboard.press('Shift+Tab');
    await expect(serviceDialog(page).getByRole('link', { name: /^agendar no whatsapp$/i })).toBeFocused();
  });

  test('Escape devolve o foco ao botão que abriu o modal', async ({ page }) => {
    await page.keyboard.press('Escape');
    await expect(serviceDialog(page)).toBeHidden();
    await expect(serviceDetails(page)).toBeFocused();
  });
});

test('modal isola o fundo e restaura foco e estado anterior em todas as formas de fechamento', async ({ page }) => {
  await page.evaluate(() => {
    document.body.style.setProperty('overflow', 'scroll', 'important');
    const alreadyInert = document.createElement('aside');
    alreadyInert.id = 'preexisting-inert';
    alreadyInert.setAttribute('inert', '');
    document.body.append(alreadyInert);
  });

  const triggers = page.locator('#servicos').getByRole('button', { name: /^ver detalhes$/i });
  for (const [index, close] of ['escape', 'icon', 'button', 'backdrop'].entries()) {
    const trigger = triggers.nth(index);
    await trigger.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(page.locator('#root')).toHaveJSProperty('inert', true);
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
    await page.locator('header a').first().evaluate(element => (element as HTMLElement).focus());
    await expect(dialog.getByRole('button', { name: 'Fechar Modal', exact: true })).toBeFocused();

    if (close === 'escape') await page.keyboard.press('Escape');
    else if (close === 'icon') await dialog.getByRole('button', { name: 'Fechar Modal', exact: true }).click();
    else if (close === 'button') await dialog.getByRole('button', { name: /^fechar$/i }).click();
    else await dialog.click({ position: { x: 2, y: 2 } });

    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(page.locator('#root')).toHaveJSProperty('inert', false);
    await expect(page.locator('#preexisting-inert')).toHaveJSProperty('inert', true);
    expect(await page.locator('body').evaluate(element => ({
      value: element.style.getPropertyValue('overflow'),
      priority: element.style.getPropertyPriority('overflow'),
    }))).toEqual({ value: 'scroll', priority: 'important' });
  }
});

test('links de conversão usam o número e os atributos de WhatsApp aprovados', async ({ page }) => {
  const outlets = page.getByRole('link', { name: /whatsapp|^agendar(?: avaliação)?$|^saber mais$/i, includeHidden: true })
    .or(page.locator('a[href*="wa.me" i], a[href*="whatsapp" i]'));
  await expect(outlets).toHaveCount(17);
  for (const link of await outlets.all()) {
    await expectWhatsAppLink(link);
  }

  const header = page.getByRole('banner');
  await header.getByRole('button', { name: 'Abrir Menu', exact: true }).click();
  await expectWhatsAppLink(header.getByRole('link', { name: /^agendar pelo whatsapp$/i }));
  await header.getByRole('button', { name: 'Fechar Menu', exact: true }).click();

  await serviceDetails(page).click();
  await expectWhatsAppLink(serviceDialog(page).getByRole('link', { name: /^agendar no whatsapp$/i }));
});
