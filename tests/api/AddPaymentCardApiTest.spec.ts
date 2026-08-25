import { test, expect } from '@playwright/test';
import credentials from '../../data/new-user.json';
import { TestData } from '../../utils/TestData';
import { AuthApiClient } from '../../api/AuthApiClient';
import { CardApiClient } from '../../api/CardApiClient';

test.describe('Card API Tests', () => {
  test('Add unique card via API', async ({ request }) => {
    const authClient = new AuthApiClient(request);
    const token = await authClient.login(credentials.email, credentials.password);

    const cardApiClient = new CardApiClient(request);
    const cardNumber = Number(TestData.generateUniqueCardNumber());
    const holderName = TestData.generateCardHolderName();

    const response = await cardApiClient.addCard(token, holderName, cardNumber, 2, 2080);

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.status).toBe('success');
    expect(body.data.fullName).toBe(holderName);
    expect(body.data.cardNum).toBe(cardNumber);
    expect(body.data.expMonth).toBe(2);
    expect(body.data.expYear).toBe(2080);
  });
});