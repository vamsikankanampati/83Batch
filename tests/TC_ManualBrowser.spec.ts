import {test, chromium, firefox} from '@playwright/test';

test('manual browser test', async () => {

    //const browser = await chromium.launch({ headless: false});
    //const browser = await firefox.launch({ headless: false});
    const browser = await chromium.launch({ headless: false,channel:'msedge'});
    const context = await browser.newContext();
    const page = await context.newPage();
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
//click on logout
await page.getByRole('link', {name: 'Logout'}).click();
await page.waitForTimeout(3000);
console.log('Logout completed');
await page.pause();
});