import { test, expect } from '@playwright/test';

test('recorrer resultados de cuitonline', async ({ page }) => {
  const dni = '30408653'; // ejemplo
  await page.goto(`https://www.cuitonline.com/search/${dni}`, { waitUntil: 'domcontentloaded' });

  // Todos los contenedores de resultados
  const resultados = page.locator('div#searchResults .results .hit');

  const count = await resultados.count();
  console.log(`Se encontraron ${count} resultados`);

  for (let i = 0; i < count; i++) {
    const item = resultados.nth(i);

    // Nombre completo (dentro de <h2 class="denominacion">)
    const nombre = await item.locator('h2.denomination').textContent();

    // CUIT (aparece como texto que empieza con "CUIT:")
    const cuitTexto = await item.locator('text=CUIT:').first().textContent();

    console.log(`Resultado ${i + 1}:`);
    console.log(`  Nombre: ${nombre?.trim()}`);
    console.log(`  ${cuitTexto?.trim()}`);
  }

  expect(count).toBeGreaterThan(0); // al menos un resultado
});
