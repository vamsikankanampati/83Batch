import {test} from '@playwright/test';

test('frames', async ({ page }) => {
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
//enter into frame
const frame = page.frameLocator("//iframe[@id='rightMenu']");
//click on add button
await frame.locator("//input[@value='Add']").click();
await page.waitForTimeout(3000);
console.log('add button clicked');
//enter employee first name and last name
await frame.locator("//input[@name='txtEmpFirstName']").fill('Suresh IT');
await frame.locator("//input[@name='txtEmpLastName']").fill('Acadamy');
await page.waitForTimeout(3000);
console.log('employee details entered');
//click on save button
await frame.locator("//input[@value='Save']").click();
await page.waitForTimeout(3000);
console.log('New employee added successfully');
//click on logout option
await page.getByRole('link', {name: 'logout'}).click();
await page.waitForTimeout(3000);
console.log('logout completed');



})