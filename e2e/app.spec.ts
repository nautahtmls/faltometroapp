import { expect, test } from '@playwright/test';

test('abre o Faltômetro pela rota inicial e pela URL direta', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/faltometro$/);
  await expect(page.getByRole('heading', { name: 'Quantas aulas posso faltar?' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Posso faltar amanhã?' })).toBeVisible();
});

test('calcula faltas e apresenta erros sem travar', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/faltometro');
  await page.locator('#botao_calcular').click();
  await expect(page.locator('#texto_resultado')).toHaveText('Selecione uma área!');
  await page.getByRole('radio', { name: 'Matemática', exact: true }).check();
  await page.getByRole('spinbutton', { name: 'Horas de falta', exact: true }).fill('29');
  await page.getByRole('spinbutton', { name: 'Minutos de falta', exact: true }).fill('10');
  await page.locator('#botao_calcular').click();
  await expect(page.locator('#texto_resultado')).toHaveText('Você pode faltar 1 aula!');
  await page.getByRole('spinbutton', { name: 'Horas de falta', exact: true }).fill('30');
  await page.getByRole('spinbutton', { name: 'Minutos de falta', exact: true }).fill('0');
  await page.locator('#botao_calcular').click();
  await expect(page.locator('#texto_resultado')).toHaveText('Você já atingiu o limite de faltas!');
  await expect(page.locator('#texto_resultado')).toHaveCSS('color', 'rgb(255, 0, 0)');
  await page.getByRole('spinbutton', { name: 'Horas de falta', exact: true }).fill('0');
  await page.locator('#botao_calcular').click();
  await expect(page.locator('#texto_resultado')).toHaveText('Você pode faltar 36 aulas!');
  await expect(page.locator('#texto_resultado')).toHaveCSS('color', 'rgb(18, 81, 137)');
  expect(errors).toEqual([]);
});

test('converte as aulas e limpa resultados anteriores ao corrigir os campos', async ({ page }) => {
  await page.goto('/faltometro');
  await page.getByRole('spinbutton', { name: 'Projeto de Vida', exact: true }).fill('6');
  await page.getByRole('spinbutton', { name: 'Técnico', exact: true }).fill('2');
  await page.locator('#botao_calcular2').click();
  await expect(page.locator('#res_pv')).toHaveText('+5 horas de faltas em Projeto de Vida');
  await expect(page.locator('#res_tec')).toHaveText('+1h40m de faltas em Técnico');
  await page.getByRole('spinbutton', { name: 'Matemática', exact: true }).fill('-1');
  await page.locator('#botao_calcular2').click();
  await expect(page.locator('.erro_conversao')).toBeVisible();
  await expect(page.locator('#res_pv')).toBeEmpty();
  await page.getByRole('spinbutton', { name: 'Matemática', exact: true }).fill('');
  await page.getByRole('spinbutton', { name: 'Projeto de Vida', exact: true }).fill('0');
  await page.locator('#botao_calcular2').click();
  await expect(page.locator('.erro_conversao')).toHaveCount(0);
  await expect(page.locator('#res_pv')).toBeEmpty();
  await expect(page.locator('#res_tec')).toHaveText('+1h40m de faltas em Técnico');
});

test('mantém o tema claro e cabe na tela do celular', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/faltometro');
  await expect(page.locator('#input_porcentagem')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  const fits = await page.evaluate(() => {
    const content = document.querySelector('ion-content')?.shadowRoot?.querySelector('.inner-scroll');
    return !!content && content.scrollWidth <= content.clientWidth;
  });
  expect(fits).toBe(true);
});
