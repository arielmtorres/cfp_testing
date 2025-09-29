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


test('Register-Guia3-Ej2', async ({ page }) => {
    
    /* 
        Se ingresa un valor inesperado en edad, por ejemplo, 1000    
    */

    await page.goto("https://testaplicacionesregistro.onrender.com/register.html");

    const nombre = "Juan";
    const apellido = "Perez";
    const edad = "1000";
    const country = "Argentina";
    const sex = "M";
    const email = "juan.perez@gmail.com";
    const workDays = ["Lunes", "Miercoles"];
    const picture = "images/fotoperfil.jpg";

    await page.locator("input#name").fill(nombre);
    await page.locator("input#last-name").fill(apellido);
    await page.locator("input#age").fill(edad);
    await page.locator("id=country").selectOption(country);

    await page.locator("input#sex-" + sex.toLowerCase()).click();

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

    let summaryPage;

    try {
        [summaryPage] = await Promise.all(
            [
                page.waitForEvent("popup", {timeout: 1500}),
                page.locator("button#save-btn").click()
            ]
        ); 
    } catch(e){

        summaryPage = undefined;
    }

    await expect (page.locator("div[role='alert']")).toBeVisible();
    expect (summaryPage).toBe(undefined);
    
})