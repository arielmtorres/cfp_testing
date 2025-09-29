import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('cargar 30 transacciones', async ({ page }) => {
  // Login
  await page.goto("https://testaplicaciones.onrender.com/");
  await page.locator("#username").fill("user");
  await page.locator("#password").fill("pass");
  await page.locator("button[type='submit']").click();

  // Repetir 30 veces
  for (let i = 1; i <= 30; i++) {
    await page.click('text=Añadir transacción');   // botón modal

    // Datos aleatorios
    const fecha = faker.date.soon().toISOString().split('T')[0];
    const monto = faker.number.int({ min: 1000, max: 5000 }).toString();
    const descripcion = faker.lorem.words();

    // Completar formulario
    await page.fill('input#date', fecha);
    await page.fill('input#amount', monto);
    await page.fill('input#description', descripcion);

    // Guardar
    await page.click('button[type="submit"]');
  }
  // Chequeo final
  const cantidadPaginas = await page.locator("//li[contains(@class,'page-item')]").count();
  expect(cantidadPaginas).toEqual(6);  // o exactamente 30 si la tabla estaba vacía al inicio
});
