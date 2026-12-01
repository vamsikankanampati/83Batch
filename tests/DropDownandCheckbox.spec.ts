import {test} from '@playwright/test';

test('dropdown test', async ({ page }) => {
  await page.goto('https://sureshitacademy.in/hrms/login.php');
  await page.locator("//input[@class='btn'][@value='Continue']").click();
  await page.waitForTimeout(3000);
  console.log('Application Opened');
  //Enter username and password
  await page.locator("//input[@name='txtUserName']").fill('sureshit');
  await page.locator("//input[@name='txtPassword']").fill('sureshit');
  await page.waitForTimeout(3000);
  console.log('username & password entered');
  await page.locator("//input[@name='Submit']").click();
  await page.waitForTimeout(3000);
  console.log('Login button clicked');
  await page.waitForTimeout(3000);
  console.log('Login Completed');
  //Enter into frame
  const frame = page.frameLocator("//iframe[@id='rightMenu']");
  //select dropdown option using visible text
  //await frame.locator("//select[@name='loc_code']").selectOption("Emp. ID");
  //select dropdown option using index
 // await frame.locator("//select[@name='loc_code']").selectOption({ index: 1 });
 //select dropdown option using value
 await frame.locator("//select[@name='loc_code']").selectOption({ value: '0' });
 console.log('Dropdown option selected');
  await page.waitForTimeout(3000);
  //Enter empid in search for Textbox
  await frame.locator("//input[@name='loc_name']").fill('13463');
  console.log('Emp ID entered');
//click on search button
  await frame.locator("//input[@value='Search']").click();
  console.log('Search button clicked');
  await page.waitForTimeout(3000);
  console.log('Search Completed');
  //Click on checkbox
  await frame.locator("//input[@name='chkLocID[]']").check();
  console.log('Checkbox clicked');
  await page.waitForTimeout(3000);
  //click on delete button
  await frame.locator("//input[@value='Delete']").click();
  console.log('Delete button clicked');
  await page.waitForTimeout(3000);
  console.log('Delete Completed');
  //click on logout option
  await page.locator("//a[text()='Logout']").click();
  console.log('Logout button clicked');
  console.log('Logout Completed');
});