import { test, expect } from '@playwright/test';

test('register load with array of working days', async ({ page }) => {
  await page.goto('https://testaplicacionesregistro.onrender.com/register.html');

  // ===== Test data (English variable names) =====
  let firstName   = 'Juan';
  let lastName    = 'Perez';
  let age         = '30';
  let country     = 'Argentina';
  let sex         = 'M'; // M o F
  let email       = 'juan.perez@gmail.com';
  let workingDays = ['wednesday', 'thursday']; // <-- ids de los checkboxes
  let avatarPath  = 'images/fotoperfil.jpg';

  // ===== Fill form =====
  await page.locator('input#name').fill(firstName);
  await page.locator('input#last-name').fill(lastName);
  await page.locator('input#age').fill(age);
  await page.locator('id=country').selectOption(country);

  if (sex === 'M') {
    await page.locator('input#sex-m').click();
  } else {
    await page.locator('input#sex-f').click();
  }

  await page.locator('input#email').fill(email);

  // Marcar todos los días del array
  for (const dayId of workingDays) {
    await page.locator(`input#${dayId}`).click();
  }

  await page.locator('input#picture').setInputFiles(avatarPath);

  // ===== Open summary (popup) =====
  const [summaryPage] = await Promise.all([
    page.waitForEvent('popup'),
    page.locator('button#save-btn').click(),
  ]);

  await summaryPage.waitForLoadState();

  // ===== Assertions: title =====
  const title = await summaryPage.title();
  expect(title).toEqual('Summary');

  // ===== Locators (kept in constants) =====
  const LOCATOR_NAME     = "//div[@id='summary-details']//p[strong[contains(text(),'Nombre:')]]";
  const LOCATOR_LASTNAME = "//div[@id='summary-details']//p[strong[contains(text(),'Apellido:')]]";
  const LOCATOR_AGE      = "//div[@id='summary-details']//p[strong[contains(text(),'Edad:')]]";
  const LOCATOR_COUNTRY  = "//div[@id='summary-details']//p[strong[contains(text(),'País:')]]";
  const LOCATOR_SEX      = "//div[@id='summary-details']//p[strong[contains(text(),'Sexo:')]]";
  const LOCATOR_EMAIL    = "//div[@id='summary-details']//p[strong[contains(text(),'Correo electrónico:')]]";
  const LOCATOR_DAYS     = "//div[@id='summary-details']//p[strong[contains(text(),'Días en los que trabaja:')]]";

  // ===== Assertions: fields =====
  const summaryName = await summaryPage.locator(LOCATOR_NAME).textContent();
  expect(summaryName).toContain(firstName);

  const summaryLastName = await summaryPage.locator(LOCATOR_LASTNAME).textContent();
  expect(summaryLastName).toContain(lastName);

  const summaryAge = await summaryPage.locator(LOCATOR_AGE).textContent();
  expect(summaryAge).toContain(age);

  const summaryCountry = await summaryPage.locator(LOCATOR_COUNTRY).textContent();
  expect(summaryCountry).toContain(country);

  const summarySex = await summaryPage.locator(LOCATOR_SEX).textContent();
  expect(summarySex).toContain(sex);

  const summaryEmail = await summaryPage.locator(LOCATOR_EMAIL).textContent();
  expect(summaryEmail).toContain(email);

  // ===== Assertion: working days shown in Spanish =====
  // Mapeo id -> texto esperado en Summary
  const dayEsMap = {
    monday: 'Lunes',
    tuesday: 'Martes',
    wednesday: 'Miercoles', // así figura en la página
    thursday: 'Jueves',
    friday: 'Viernes',
    saturday: 'Sábado',
    sunday: 'Domingo',
  };

  const summaryDays = await summaryPage.locator(LOCATOR_DAYS).textContent();
  for (const dayId of workingDays) {
    expect(summaryDays).toContain(dayEsMap[dayId]);
  }
});
