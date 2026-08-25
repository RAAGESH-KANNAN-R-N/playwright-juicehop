import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly dismissBanner: Locator;
  readonly accountMenu: Locator;
  readonly loginButton: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitLogin: Locator;
  readonly navbarAccount: Locator;

  constructor(private page: Page) {
    this.dismissBanner = page.getByText('Dismiss');
    this.accountMenu = page.locator('xpath=//span[normalize-space(text())="Account"]');
    this.loginButton = page.locator('xpath=//button[@id="navbarLoginButton"]');
    this.emailInput = page.locator('xpath=//input[@id="email"]');
    this.passwordInput = page.locator('xpath=//input[@id="password"]');
    this.submitLogin = page.locator('xpath=//button[@id="loginButton"]');
    this.navbarAccount = page.locator('xpath=//button[@id="navbarAccount"]');
  }

  async goto() {
    await this.page.goto('http://localhost:3000/#/');
    await this.dismissBanner.click();
  }

  async login(email: string, password: string) {
    await this.accountMenu.click();
    await this.loginButton.click();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitLogin.click();
    await expect(this.navbarAccount).toBeVisible();
  }
}