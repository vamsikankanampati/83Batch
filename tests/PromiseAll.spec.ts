import {test} from '@playwright/test';

test('promiseall', async ({ page }) => {
  // Test Steps
  await page.goto('https://sureshitacademy.in/hrms/login.php');
   await page.locator("//input[@class='btn'][@value='Continue']").click();
  await page.waitForTimeout(3000);
  console.log('Application opened');
  //Enter username & password
  await page.locator("//input[@name='txtUserName']").fill('sureshit');
  await page.waitForTimeout(3000);
  await Promise.all([
    page.locator("//input[@name='txtPassword']").fill('sureshit'),
    page.locator("//input[@name='Submit']").click()
  ]);
  await page.waitForTimeout(3000);
  console.log('Login completed');
  //click on logout option
  await page.getByRole('link', { name: 'Logout' }).click();
  await page.waitForTimeout(3000);
  console.log('Logout completed');
});