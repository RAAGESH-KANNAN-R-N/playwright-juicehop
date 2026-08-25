import { APIRequestContext } from '@playwright/test';

export class CardApiClient {
  constructor(private request: APIRequestContext) {}

  async addCard(token: string, fullName: string, cardNum: number, expMonth: number, expYear: number) {
    return this.request.post('/api/Cards/', {
      headers: { Authorization: `Bearer ${token}` },
      data: { fullName, cardNum, expMonth, expYear },
    });
  }
}