# Juice Shop QA Automation

Playwright + TypeScript, built with the Page Object Model. Covers login, adding a payment card through the UI and adding a payment card through the API.

## Running it

**1. Run Juice Shop in Docker**
```
docker run -d -p 3000:3000 bkimminich/juice-shop
```

**2. Register a user manually**
Go to http://localhost:3000 and register with any email/password.

**3. Clone this repo**
```
git clone https://github.com/RAAGESH-KANNAN-R-N/playwright-juicehop.git
cd playwright-juicehop
```

**4. Update `data/new-user.json`** with the email/password you just registered:
```json
{
  "email": "your-email@juice-sh.op",
  "password": "yourPassword"
}
```

**5. Run the tests**
```
npm install
npx playwright install
npx playwright test
```
