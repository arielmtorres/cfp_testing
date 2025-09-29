import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('guiaEj2', async ({ page }) => {

    test.setTimeout(70 * 1000);

    await page.goto("https://testaplicaciones.onrender.com/")
  
    await page.locator("input[id='username']").fill("user");
    await page.locator("input[id='password']").fill("pass");
  
    await page.locator("button[type='submit']").click();

    expect(page.url()).toContain('transactions.html');
    
    for (let nroTransaccion = 0; nroTransaccion < 20; nroTransaccion++) {    
        
        await page.locator("//button[contains(text(), 'Añadir transacción')]").click();

        let fechaAzar = faker.date.soon().toISOString().split("T")[0];
        let montoAzar = faker.number.int({min:1000, max: 5000}).toString();
        let descripcionAzar = faker.lorem.words();

        //Esperamos un segundo a que se cargue el formulario para la carga de transacciones
        await page.waitForTimeout(1000);

        await page.locator("input#date").fill(fechaAzar);
        await page.locator("input#amount").fill(montoAzar);
        await page.locator("input#description").fill(descripcionAzar);
        
        await page.locator("button[type='submit']").click();
    }

   // ya tengo las 20 transacciones cargadas, ahora completar con el expect

    // 1er paso ---> Determinar cuantas paginas de segeneraron
    // 2do paso ---> Recorrer
    // 3er paso ---> si no es 6, ver que está fallando
/*    let cantidadPaginas = await page.locator("//li[contains(@class, 'page-item')]").count();

    expect(cantidadPaginas).toEqual(6);
*/



    let cantidadPaginas = await page.locator("//ul[@id='pagination']//li").count();
   
    let cantidadTransaccionesAcumuladas = 0;

    for (let nroPagina = 1; nroPagina <= cantidadPaginas; nroPagina++) {
        // Hacer click en la pagina nroPagina
        await page.locator(`//ul[@id='pagination']//li//a[contains(@data-page,='${nroPagina}']]`).click();
        await page.waitForTimeout(1000);
        await page.locator("//tbody[@id='transactions-list']//tr").count();

        //   //ul[@id='pagination']//li//a[contains(@data-page,"2")]


         await page.waitForTimeout(1000);

        let cantidadTransaccionesPagina = await page.locator("//tbody[@id='transactions-list']//tr").count();
         
        cantidadTransaccionesAcumuladas += cantidadTransaccionesPagina;

    }   
    
    expect(cantidadTransaccionesAcumuladas).toEqual(20);




});