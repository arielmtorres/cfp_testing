import { test, expect } from '@playwright/test';
import { CountQueuingStrategy } from 'node:stream/web';

test('carga de registro', async ({ page }) => {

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
    /*
    if (sex === "M") {
        await page.locator("input#sex-m").click();
    } else {
        await page.locator("input#sex-f").click();
    }*/

   await page.locator(`input#sex-${sex.toLowerCase()}`).click();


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
    await page.screenshot({ path: 'evidencia/registro.png' });  //para hacer un screen shot de    la pagina de registro
    await summaryPage.waitForLoadState();

    await summaryPage.screenshot({ path: 'evidencia/resumen.png' });  //para hacer un screen shot de    la pagina de resumen
    

    let titulo = await summaryPage.title();

    expect (titulo).toEqual("Summary");

    const [summaryName, summarySurname, summaryAge,
        summarySex, summaryCountry, summaryWorkDays,
        summaryEmail] = await Promise.all([

            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Nombre:')]/ancestor::p").textContent(),
            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Apellido:')]/ancestor::p").textContent(),
            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Edad:')]/ancestor::p").textContent(),
            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Sexo:')]/ancestor::p").textContent(),
            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'País:')]/ancestor::p").textContent(),
            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Días en los que trabaja:')]/ancestor::p").textContent(),
            summaryPage.locator("//div[@id='summary-details']//p//strong[contains(text(), 'Correo electrónico:')]/ancestor::p").textContent()

        ])

    expect (summaryName).toContain(nombre);
    expect (summarySurname).toContain(apellido);
    expect (summaryAge).toContain(edad);
    expect (summaryCountry).toContain(country);
    expect (summarySex).toContain(sex);
    expect (summaryEmail).toContain(email);
    expect (summaryWorkDays).toContain(workDays.join(", "));





});