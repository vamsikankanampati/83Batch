import {test} from '@playwright/test'

test('open application', async ({page}) => {
await page.goto('https://sureshitacademy.in/hrms/login.php');
await page.locator("//input[@class='btn'][@value='Continue']").click();
await page.waitForTimeout(3000);
console.log('application opened');
//wait for lofin name text is visible
await page.locator("//input[@name='txtUserName']").waitFor({state: 'visible'});
console.log('Username textbox is visible');
//enter user name
await page.locator("//input[@name='txtUserName']").fill('sureshit');
console.log('enetred username');
//enter password
await page.locator("//input[@name='txtPassword']").fill('sureshit');
console.log('password entered');
//wait for login button to be visible
await page.locator("//input[@name='Submit']").waitFor({state: 'visible'});
console.log('Login button is visible');
//click on login button
await page.locator("//input[@name='Submit']").click();
console.log('Login completed');
//wait for employee information page is loaded
await page.waitForLoadState('load');
console.log('Employee info page is loaded')
//click on logout option
await page.locator("//a[text()='Logout']").click();
console.log('Clicked on logout option');
//wait for timeout
await page.waitForTimeout(3000);
console.log('Waited for 3 seconds');

});