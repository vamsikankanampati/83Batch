import {test, expect} from '@playwright/test';

test('verification', async ({ page }) => {
    await page.goto('https://sureshitacademy.in/hrms/login.php');
    await page.locator("//input[@class='btn'][@value='Continue']").click();
    await page.waitForTimeout(3000);
    console.log('application opened');
    await expect(page).toHaveURL('https://sureshitacademy.in/hrms/login.php');
    console.log('URL verified');
    //verify login name label/text
    await expect(page.locator("//td[text()='Login Name : ']")).toBeVisible();
    console.log('username label verified');
    //enter username and password
    await page.locator("//input[@name='txtUserName']").fill('sureshit');
    await page.locator("//input[@name='txtPassword']").fill('sureshit');
    console.log('Login button verified');
    //click the login button
    await expect(page.locator("//input[@name='Submit']")).toBeVisible();
    console.log('Login completed');
    //verify page title
    await expect(page).toHaveTitle('Suresh IT');
    console.log('page title verified');
    //click on logout option
    await page.getByRole('link', { name: 'Logout' }).click();
    console.log('Logout Completed');


});