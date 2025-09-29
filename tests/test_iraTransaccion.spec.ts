import { test, expect } from '@playwright/test';

test('seguridad: bloquear acceso sin login', async ({ page }) => {
  // Intentar entrar directo a transacciones
  await page.goto('https://testaplicaciones.onrender.com/transactions.html');

  // Verificar redirección (URL contiene la raíz o login)
  await expect(page).toHaveURL(/onrender\.com/);

  // Chequear que estamos en la pantalla de login
  await expect(page.locator('h2')).toHaveText(/login/i);
});
