import {test} from '@playwright/test'

test('file upload test', async ({page}) => {
  await page.goto('https://sureshitacademy.in/hrms/login.php');
  await page.locator("//input[@class='btn'][@value='Continue']").click();
  await page.waitForTimeout(3000);
  console.log('Application opened');
  await page.locator("//input[@name='txtUserName']").fill('sureshit');
  await page.locator("//input[@name='txtPassword']").fill('sureshit');
    await page.waitForTimeout(3000);
  console.log('Application opened');
  await page.locator("//input[@name='Submit']").click();
  await page.waitForTimeout(3000);
  console.log('Logged in Completed');
  //Enter into frame
  const frame = page.frameLocator("//iframe[@id='rightMenu']");
  //click on add button
  await frame.locator("//input[@value='Add']").click();
  await page.waitForTimeout(3000);
  console.log('Clicked on Add button');
  //Enter employee first name and last name
  await frame.locator("//input[@name='txtEmpFirstName']").fill('vamsi from');
  await frame.locator("//input[@name='txtEmpLastName']").fill('Suresh IT');
  await page.waitForTimeout(3000);
  console.log('Entered employee details');
  //Upload file
  await frame.locator("//input[@name='photofile']").setInputFiles("C:/Users/kankanv/Downloads/Image.jpg");
  await page.waitForTimeout(3000);
  console.log('File uploaded successfully');
  //Click on save button
  await frame.locator("//input[@value='Save']").click();
  await page.waitForTimeout(3000);
  console.log('New Employee added successfully');
  //Click on logout option
  await page.locator("//a[text()='Logout']").click();
  await page.waitForTimeout(3000);
  console.log('Logged Completed');
})