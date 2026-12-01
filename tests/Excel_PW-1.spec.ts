import * as XLSX from 'xlsx';
import {test} from '@playwright/test';

test('Excel with Playwright ',async ({page}) => {
  //Read Test Data from Excel
const workbook = XLSX.readFile("C:\\Users\\kankanv\\OneDrive - Virgin Media O2\\1Playwright\\Playwright_suresh IT\\83Batch\\83Batch-K.VamsiKrishna-Object-Element-Info.xlsx");
const sheet    = workbook.Sheets["TestData"];
//conver into JSON 
const testData : any[] = XLSX.utils.sheet_to_json(sheet);
console.log(testData);
let excelusername = testData[0].username;
let excelpassword = testData[0].password;
console.log(excelusername, excelpassword);
//Apply with Application 
await page.goto("https://sureshitacademy.in/hrms/login.php");
await page.locator("//input[@class='btn'][@value='Continue']").click();
await page.waitForTimeout(3000);
console.log("Application opened");
//Enter username & password from Excel file
await page.locator("//input[@name='txtUserName']").fill(excelusername);
await page.locator("//input[@name='txtPassword']").fill(excelpassword);
await page.waitForTimeout(3000);
console.log("Username and password entered from excel file");
//click on login button
await page.locator("//input[@name='Submit']").click();
await page.waitForTimeout(3000);
console.log("Login Completed");
//click on logout option
await page.locator("//a[text()='Logout']").click();
await page.waitForTimeout(3000);
console.log("Logout Completed");


});