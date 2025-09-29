import { test, expect } from '@playwright/test';
test('carga de registro', async ({ page }) => {
 await
page.goto("https://testaplicacionesregistro.onrender.com/register.html");
 const nombre = "Juan";
 await page.locator("input#name").fill(nombre),
 await page.locator("input#last-name").fill("Perez"),
 await page.locator("input#age").fill("30"),
 await page.locator("id=country").selectOption("Argentina"),
 await page.locator("input#sex-m").click(),
 await page.locator("input#email").fill("juan.perez@gmail.com"),
 await page.locator("input#wednesday").click(),
 await
page.locator("input#picture").setInputFiles("images/fotoperfil.jpg")
 let [summaryPage] = await Promise.all(
 [
 page.waitForEvent("popup"),
 page.locator("button#save-btn").click()
 ]
 );
 await summaryPage.waitForLoadState();
 let titulo = await summaryPage.title();
 expect (titulo).toEqual("Summary");
 let summaryName = await summaryPage.locator("//div[@id='summarydetails']//p//strong[contains(text(),'Nombre:')]/ancestor::p").textContent();
 expect (summaryName).toContain(nombre);
}); 


