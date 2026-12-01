import * as XLSX from 'xlsx';

const workbook = XLSX.readFile("C:/Users/kankanv/OneDrive - Virgin Media O2/1Playwright/Playwright_suresh IT/83Batch/83Batch-K.VamsiKrishna-Object-Element-Info.xlsx");
const sheet = workbook.Sheets["Test"];
//console.log(sheet);
//convert sheet to JSON
const data : any[] = XLSX.utils.sheet_to_json(sheet);
console.log(data);
let rownum = 1;
let empid = data[rownum].EmpID;
let empname = data[rownum].EmpName;
let empemail = data[rownum].EmpEmail;
let empnp = data[rownum].EmpNo;
console.log(empid + "||" + empname + "||" + empemail + "||" + empnp);