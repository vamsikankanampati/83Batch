import {test} from '@playwright/test';

test('Web Table', async ({ page }) => {
  await page.goto('C:/Users/kankanv/Downloads/WebTable.html');
  await page.waitForTimeout(3000);
  console.log('Application Opened');
  //Count :
  const rows = await page.locator("//*[@id='idCourse']/tbody/tr").count();
  const col = await page.locator("//*[@id='idCourse']/tbody/tr[1]/td").count();
  const rows_col = await page.locator("//*[@id='idCourse']/tbody/tr/td").count();
  console.log('Number of rows:', rows);
  await page.waitForTimeout(3000);
  console.log('Number of columns:', col);
  await page.waitForTimeout(3000);
  console.log('Number of rows and columns:', rows_col);
  await page.waitForTimeout(3000);
  //Data - Cell
 let cellData = await page.locator("//*[@id='idCourse']/tbody/tr[2]/td[2]").textContent();
  console.log('Data in first cell:', cellData);
  await page.waitForTimeout(3000);
  //Data - Whole Table
  for(let i =1; i<=rows; i++) {
   let data = await page.locator("//*[@id='idCourse']/tbody/tr["+i+"]").innerText();
   console.log(data);
  }
});