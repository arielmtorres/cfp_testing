import { test, expect } from '@playwright/test';


test('test de creacion de transacciones', async ({ page }) => {


    await page.goto("https://testaplicaciones.onrender.com/")
  
    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");
  
    await page.locator("button[type='submit']").click();

    expect(page.url()).toContain('transactions.html');
    
    await page.locator("//button[contains(text(), 'Añadir transacción')]").click();

    await page.locator("input#date").fill("2025-09-10");
    await page.locator("input#amount").fill("1000");
    await page.locator("input#description").fill("algo");
    
    await page.locator("button[type='submit']").click();

    expect(page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]")).toHaveText("2025-09-10");
    expect(page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]")).toHaveText("1000");
    expect(page.locator("//tbody[@id='transactions-list']//tr[1]//td[3]")).toHaveText("algo");
  
})