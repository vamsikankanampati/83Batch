import { test } from '@playwright/test';
import screenshot from 'screenshot-desktop';

test('open application', async ({ page }) => {
  await page.goto('https://sureshitacademy.in/hrms/login.php');

  await page.locator("//input[@class='btn'][@value='Continue']").click();
  await page.waitForTimeout(3000);

  console.log('application opened');

  // Enter username and password
  await page.locator("//input[@name='txtUserName']").fill('sureshit');
  await page.locator("//input[@name='txtPassword']").fill('sureshit');

  // Click login
  await page.locator("//input[@name='Submit']").click();
  await page.waitForTimeout(5000);

  console.log('login completed');

  // Capture entire desktop (tabs + URL bar + taskbar)
  await screenshot({
    filename: 'C:/Users/kankanv/OneDrive - Virgin Media O2/Desktop/login-screen.png'
  });
});