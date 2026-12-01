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
console.log("***********************");
//Write to data excel or write 19 to 22 lines, or write 23 to 27 lines
// XLSX.utils.sheet_add_aoa(sheet,[["104"]],{origin: 'A5'});
// XLSX.utils.sheet_add_aoa(sheet,[["Vamsi"]],{origin: 'B5'});
// XLSX.utils.sheet_add_aoa(sheet,[["Vamsi@gmail.com"]],{origin: 'C5'});
// XLSX.utils.sheet_add_aoa(sheet,[["8383848585"]],{origin: 'D5'});
XLSX.utils.sheet_add_aoa(
    sheet,
    [["105", "Vamsi", "Vamsi@gmail.com", "8383848585"]],
    { origin: "A6" }
);
XLSX.writeFile(workbook, "C:/Users/kankanv/OneDrive - Virgin Media O2/1Playwright/Playwright_suresh IT/83Batch/83Batch-K.VamsiKrishna-Object-Element-Info.xlsx");
console.log("Data written to Excel successfully.");
console.log("***********************");
