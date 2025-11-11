import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://hyperskill.org/');
  }

  async openLoginForm() {
    const loginLink = this.page.locator(
      "//a[@href='https://hyperskill.org/login?next=/study-plan&utm_source=homepage']",
    );
    await expect(loginLink).toBeVisible();
    await loginLink.click();
  }

  async login(email: string, password: string) {
    await this.page.locator("//input[@type='email']").fill(email);
    await this.page.locator("//input[@type='password']").fill(password);
    await this.page.locator('//button[@data-testid]').click();
  }

  async assertInvalidLogin() {
    await expect(this.page.locator("//div[@class='alert alert-danger']")).toHaveText(
      'Invalid email or/and password.',
    );
  }

  async assertValidLogin() {
    await expect(this.page.locator("//h5[contains(text(), 'Python Developer')]")).toHaveText(
      'Python Developer',
    );
  }
}
