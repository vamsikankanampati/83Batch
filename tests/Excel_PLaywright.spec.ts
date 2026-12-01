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



});