import { test, expect } from '@playwright/test';
import credentials from '../../data/new-user.json';
import { TestData } from '../../utils/TestData';
import { LoginPage } from '../../pages/LoginPage';
import { PaymentMethodsPage } from '../../pages/PaymentMethodPage';
test.describe('Payment Card Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(credentials.email, credentials.password);
    });

    test('Add Payment Card', async ({ page }) => {
        const paymentPage = new PaymentMethodsPage(page);
        const cardNumber = TestData.generateUniqueCardNumber();
        const holderName = TestData.generateCardHolderName();

        await paymentPage.navigateToAddCard();
        await paymentPage.addCard(holderName, cardNumber, '12', '2080');
    });
});