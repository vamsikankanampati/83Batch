import * as XLSX from 'xlsx';

const workbook = XLSX.readFile("C:/Users/kankanv/OneDrive - Virgin Media O2/1Playwright/Playwright_suresh IT/83Batch/83Batch-K.VamsiKrishna-Object-Element-Info.xlsx");
const sheet = workbook.Sheets["Test"];
//console.log(sheet);
//convert sheet to JSON
const data : any[] = XLSX.utils.sheet_to_json(sheet);
//console.log(data);
//let rownum = 1;
for(let i = 0; i < data.length; i++){
let empid = data[i].EmpID;
let empname = data[i].EmpName;
let empemail = data[i].EmpEmail;
let empnp = data[i].EmpNo;
console.log(empid + "||" + empname + "||" + empemail + "||" + empnp);
}