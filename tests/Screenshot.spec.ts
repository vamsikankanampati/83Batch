import {test} from '@playwright/test';

test('Screenshot with Playwright', async ({page}) => {
  await page.goto("https://sureshitacademy.in/hrms/login.php");
  await page.locator("//input[@class='btn'][@value='Continue']").click();
  await page.waitForTimeout(3000);
  console.log("Application opened");
  //Enter username & password
  await page.locator("//input[@name='txtUserName']").fill("sureshit");
  await page.locator("//input[@name='txtPassword']").fill("sureshit");
  await page.waitForTimeout(3000);
  console.log("Username and password entered");
 //click on login button
  await page.locator("//input[@name='Submit']").click();
  console.log("Login Completed");
  //screenshot for whole page
  await page.screenshot({path: 'C:\\Users\\kankanv\\OneDrive - Virgin Media O2\\Pictures\\wholepage.png', fullPage: true});
  console.log("Whole Screenshot is captured");
  await page.waitForTimeout(3000);
  //screenshot of particular element
  await page.locator("//a[text()='Logout']").screenshot({path: 'C:\\Users\\kankanv\\OneDrive - Virgin Media O2\\Pictures\\logout.png'});
  console.log("Element Screenshot is captured");
  await page.waitForTimeout(3000);
  //screenshot of particular area 
  await page.screenshot({path: 'C:\\Users\\kankanv\\OneDrive - Virgin Media O2\\Pictures\\area.png', clip: {x: 0, y: 0, width: 500, height: 500}});
  console.log("Area Screenshot is captured");
  await page.waitForTimeout(3000);
  //click on logout option
  await page.locator("//a[text()='Logout']").click();
  await page.waitForTimeout(3000);
  console.log("Logout Completed");


});