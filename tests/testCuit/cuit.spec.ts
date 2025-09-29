import { test, expect } from '@playwright/test';
import personas from '../data/dniToTest.json';

test('cuit online con json', async ({ page }) => {
  for (let persona of personas) {
    let dni = persona.dni;

    await page.goto(`https://www.cuitonline.com/search/${dni}`, { waitUntil: 'domcontentloaded' });

    // Usar la clase correcta <span class="cuit">
    let cuitTexto = await page.locator('span.cuit').first().textContent();
    console.log(`CUIT encontrado: ${cuitTexto}`);

    // Validar que el CUIT contenga el DNI
    expect(cuitTexto).toContain(dni);
  }
});
