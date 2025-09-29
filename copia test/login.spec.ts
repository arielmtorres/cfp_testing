import { test, expect } from '@playwright/test';
import incorrectDatas from "./data/datosincorrectos.json";
test('login ok al sistema', async ({ page }) => {
 await page.goto("https://testaplicaciones.onrender.com/")

 await page.locator("input[id='username']").fill("user");
 await page.locator("input[id='password']").fill("pass");

 await page.locator("button[type='submit']").click();
 expect(page.url()).toContain('transactions.html');
});
test('login por datos incorrectos al sistema', async ({ page }) => {
 for (let incorrectData of incorrectDatas) {

 await page.goto("https://testaplicaciones.onrender.com/")

 await page.locator("input[id='username']").fill(incorrectData.user);
 await
page.locator("input[id='password']").fill(incorrectData.password);

 await page.locator("button[type='submit']").click();
 //expect(page.locator("div[role='alert']")).toBeVisible();
 expect(page.url()).toEqual("https://testaplicaciones.onrender.com/");
 }
});
test('login por contraseña incorrecto al sistema', async ({ page }) => {
 await page.goto("https://testaplicaciones.onrender.com/")

 await page.locator("input[id='username']").fill("user");
 await page.locator("input[id='password']").fill("pass1");

 await page.locator("button[type='submit']").click();
 expect(page.locator("div[role='alert']")).toBeVisible();
 expect(page.url()).toEqual("https://testaplicaciones.onrender.com/");
});
test('login campos vacios al sistema', async ({ page }) => {
 await page.goto("https://testaplicaciones.onrender.com/")

 await page.locator("input[id='username']").fill("");
 await page.locator("input[id='password']").fill("pass");

 await page.locator("button[type='submit']").click();
 expect(page.url()).toEqual("https://testaplicaciones.onrender.com/");

}); 
test('Botón abrir modal de nueva transacción', async ({ page }) => {
 
  await page.goto("https://testaplicaciones.onrender.com/");
  await page.locator("#username").fill("user");
  await page.locator("#password").fill("pass");
  await page.locator("button[type='submit']").click();
  await expect(page).toHaveURL(/transactions.html/);

  
  await page.getByRole('button', { name: 'Añadir transacción' }).click();

  await expect(page.locator('#transactionModal')).toBeVisible();
});
