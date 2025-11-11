import { expect } from '@playwright/test';
import { test } from '../fixtures/fixtures';

test.describe('Hyperskill login tests', () => {
  test('login with invalid and valid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.openLoginForm();

    // ❌ Неверный пароль
    await loginPage.login('starcenkob799@gmail.com', 'Sanchez1337228148');
    await loginPage.assertInvalidLogin();

    // ✅ Верный пароль
    await loginPage.login('starcenkob799@gmail.com', 'Sanchez13372281488');
    await loginPage.assertValidLogin();
  });
});
