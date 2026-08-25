import { APIRequestContext } from '@playwright/test';

export class AuthApiClient {
    constructor(private request: APIRequestContext) {}

    async login(email: string, password: string) {
        const response = await this.request.post('/rest/user/login', { data: { email, password } });
        const body = await response.json();
        return body.authentication.token;
    }
}