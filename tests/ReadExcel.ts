import * as XLSX from 'xlsx';

const workbook = XLSX.readFile("C:/Users/kankanv/OneDrive - Virgin Media O2/1Playwright/Playwright_suresh IT/83Batch/83Batch-K.VamsiKrishna-Object-Element-Info.xlsx");
const sheet = workbook.Sheets["Test"];
console.log(sheet);