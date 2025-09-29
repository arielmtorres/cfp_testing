import { test, expect } from '@playwright/test';
import incorrectDatas from "./data/datosincorrectos.json";


test('Login ok al sistema', async ({ page }) => {

  // 1. Ir a la página de login
  await page.goto('https://testaplicaciones.onrender.com/');

  // 2. Ingresar usuario y contraseña
  //await page.fill('#username', 'user23');
  await page.locator("input[id='username']").fill("user");
  await page.fill('#password', 'pass');

  await page.pause();

  //await page.click('button[type="submit"]');
  await page.locator('button[type="submit"]').click();

  //await page.waitForURL('**/transactions.html'); 
  expect(page.url()).toContain('transactions.html');

});


test('añadir nueva transacción', async ({ page }) => {
  //  login
  await page.goto("https://testaplicaciones.onrender.com/");
  await page.locator("#username").fill("user");
  await page.locator("#password").fill("pass");
  await page.locator("button[type='submit']").click();
  
 
  //  abrir modal
  await page.locator("//button[contains(text(), Añadir transacción']").click();
  await expect(page.locator('#transactionModal')).toBeVisible();

  //  completar formulario
  await page.locator('input #date').fill('2025-09-26');
  await page.locator('input #amount').fill('21321321');
  await page.locator('input#description').fill('Prueba Playwright');

 

  // validar que la transacción se agregó
  await expect(page.locator('#transactions-list')).toContainText('Prueba Playwright');
});

