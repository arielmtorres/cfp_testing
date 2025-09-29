import { test, expect } from '@playwright/test';

import incorrecDatas from "./data/datosincorrectos.json";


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

test('Login datos incorrectos al sistema', async ({ page }) => {

  for (let incorrecData of incorrecDatas){

  // 1. Ir a la página de login
  await page.goto('https://testaplicaciones.onrender.com/');

  // 2. Ingresar usuario y contraseña
  //await page.fill('#username', 'user23');
  await page.locator("input[id='username']").fill(incorrecData.user);
  await page.fill('#password', incorrecData.password);

  await page.pause();

  //await page.click('button[type="submit"]');
  await page.locator('button[type="submit"]').click();

  //await page.waitForURL('**/transactions.html'); 
  expect(page.url()).toEqual('https://testaplicaciones.onrender.com/');
  }
});