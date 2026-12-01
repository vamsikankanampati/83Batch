import {test, expect} from '@playwright/test';
test('open application', async ({page}) => {
await page.goto('https://sureshitacademy.in/hrms/login.php');
await page.locator("//input[@class='btn'][@value='Continue']").click();
await page.waitForTimeout(3000);
console.log('application opened');
//enter username and password
await page.locator("//input[@name='txtUserName']").fill('sureshit');
await page.locator("//input[@name='txtPassword']").fill('sureshit');
//click on login button
await page.locator("//input[@name='Submit']").click();
await page.waitForTimeout(3000);
console.log('login completed');
//click on logout
await page.getByRole('link', {name: 'Logout'}).click();
await page.waitForTimeout(3000);
console.log('Logout completed');
})