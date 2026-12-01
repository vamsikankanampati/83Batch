# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TestSuite_Regression.spec.ts >> Regression Suite >> TC001 - Login_Logout
- Location: tests\TestSuite_Regression.spec.ts:4:1

# Error details

```
ReferenceError: General is not defined
```

# Test source

```ts
  1  | import {test} from '@playwright/test'
  2  | 
  3  | test.describe('Regression Suite', () => {
  4  | test("TC001 - Login_Logout", async ({ page }) => {
  5  |     //---Test Steps
> 6  |    let obj = new General(page);
     |              ^ ReferenceError: General is not defined
  7  |    await obj.openApplication();
  8  |    await obj.login();
  9  |    await obj.logout();
  10 | });
  11 | test("TC002 - Add New Employee", async ({ page }) => {
  12 |     let obj = new General(page);
  13 |     await obj.openApplication();
  14 |     await obj.waitStmt();
  15 |     await obj.login();
  16 |     await obj.waitStmt();
  17 |     await obj.addNewEmployee();
  18 |     await obj.waitStmt();
  19 |     await obj.logout();
  20 |     await obj.waitStmt();
  21 | });
  22 | })
```