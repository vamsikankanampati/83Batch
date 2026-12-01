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
//perform mouseover for PIM mainmenu
await page.getByText('PIM').hover();
console.log('Mouse over action performed on PIM menu');
await page.waitForTimeout(3000);
//click on add employee sub menu
await page.getByText('Add employee').click();
console.log('Clicked on add employee sub menu');
await page.waitForTimeout(3000);
//click on logout option
await page.getByRole('link', { name: 'Logout' }).click();
console.log('Logout Completed');
await page.waitForTimeout(3000);

})