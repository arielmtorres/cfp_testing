import { test, expect } from '@playwright/test';
import { CountQueuingStrategy } from 'node:stream/web';

test('imagen', async ({ page }) => {

    await page.goto("https://testaplicacionesregistro.onrender.com/register.html");

    const nombre = "Juan";
    const apellido = "Perez";
    const edad = "30";
    const country = "Argentina";
    const sex = "M";
    const email = "juan.perez@gmail.com";
    const workDays = ["Lunes", "Miercoles"];
    const picture = "images/fotoperfil.jpg";

    await page.locator("input#name").fill(nombre);
    await page.locator("input#last-name").fill(apellido);
    await page.locator("input#age").fill(edad);
    await page.locator("id=country").selectOption(country);

    await page.locator(input#sex-${sex.toLowerCase()}).click();

    await page.locator("input#email").fill(email);

    for (let workDay of workDays){
        switch (workDay){
            case "Lunes":
                await page.locator("input#monday").click();
                break;
            case "Martes":
                await page.locator("input#tuesday").click();
                break;
            case "Miercoles":
                await page.locator("input#wednesday").click();
                break;
            case "Jueves":
                await page.locator("input#tuesday").click();
                break;
            case "Viernes":
                await page.locator("input#tuesday").click();
        }
    }
    
    await page.locator("input#picture").setInputFiles(picture)

    let [summaryPage] = await Promise.all(
        [
            page.waitForEvent("popup"),
            page.locator("button#save-btn").click()
        ]
    ); 

    await summaryPage.waitForLoadState();
    //    otra manera de hacerlo es:
    //   //strong[contains(text(), 'Foto perfil:')]/ancestor::p//img
    let imageSrc = await summaryPage
        .locator("//strong[contains(text(), 'Foto perfil:')]/following-sibling::img")
        .getAttribute("src");

    expect (imageSrc).toContain("data:image/jpeg");
})