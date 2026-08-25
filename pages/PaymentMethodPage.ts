import { Page, Locator, expect } from '@playwright/test';

export class PaymentMethodsPage {
  readonly cookieBanner: Locator;
  readonly navbarAccount: Locator;
  readonly ordersAndPayment: Locator;
  readonly myPaymentOptions: Locator;
  readonly addNewCard: Locator;
  readonly nameInput: Locator;
  readonly cardNumberInput: Locator;
  readonly expiryMonth: Locator;
  readonly expiryYear: Locator;
  readonly submitButton: Locator;

  constructor(private page: Page) {
    this.cookieBanner = page.getByText('Me want it!');
    this.navbarAccount = page.locator('xpath=//button[@id="navbarAccount"]');
    this.ordersAndPayment = page.locator('(//span[normalize-space(text())="Orders & Payment"])[2]');
    this.myPaymentOptions = page.locator('xpath=//span[normalize-space(text())="My Payment Options"]');
    this.addNewCard = page.locator('xpath=//mat-panel-title[normalize-space(text())="Add new card"]');
    this.nameInput = page.getByLabel('Name');
    this.cardNumberInput = page.getByLabel('Card Number');
    this.expiryMonth = page.getByLabel('Expiry Month');
    this.expiryYear = page.getByLabel('Expiry Year');
    this.submitButton = page.locator('#submitButton');
  }

  async navigateToAddCard() {
    await this.cookieBanner.click();
    await this.navbarAccount.click();
    await this.ordersAndPayment.click();
    await this.myPaymentOptions.click();
    await this.addNewCard.click();
  }

  async addCard(holderName: string, cardNumber: string, month: string, year: string) {
    await this.nameInput.fill(holderName);
    await this.cardNumberInput.fill(cardNumber);
    await this.expiryMonth.selectOption(month);
    await this.expiryYear.selectOption(year);
    await this.submitButton.click();
  }
}