import {test} from '@playwright/test'

test ('keyboard', async ({page}) => {
    test.setTimeout(60000);
    await page.goto('https://sureshitacademy.in/hrms/login.php');
await page.locator("//input[@class='btn'][@value='Continue']").click();
await page.waitForTimeout(3000);
console.log('application opened');
//perform tab
await page.keyboard.press('Tab');
await page.waitForTimeout(3000);
console.log('Performed TAB');
//enter username
await page.keyboard.type('sureshit');
await page.waitForTimeout(3000);
console.log('Entered username');
//perform tab to move to password field
await page.keyboard.press('Tab');
await page.waitForTimeout(3000);
console.log('Performed tab to password field');
//enter password
await page.keyboard.type('sureshit');
await page.waitForTimeout(3000);
console.log('Entered Password');
//perform tab to move to login button
await page.keyboard.press('Tab');
await page.waitForTimeout(3000);
console.log('performed tab to login button');
//press enter to login
await page.keyboard.press('Enter');
await page.waitForTimeout(3000);
console.log('pressed enter to login');
console.log('Login completed');
//perform tab for 2 times
//here 2 ways are there repeat the code line for 2 time like below
// await page.keyboard.press('Enter');
// await page.keyboard.press('Enter');
// //press enter to logout
// await page.keyboard.press('Enter');
// await page.waitForTimeout(3000);
// or else loop concept instead of writing code for two times
for(let i = 1; i<=2; i++){
    await page.keyboard.press('Tab');
    console.log('Performed tab');
}
await page.waitForTimeout(3000);
//perform enter
await page.keyboard.press('Enter');
await page.waitForTimeout(3000);
console.log('performed enter');
console.log('logout completed');
//perform alt + F4 to close the browser window
// await page.keyboard.press('Alt+F4');
// await page.waitForTimeout(3000);
// console.log('Performed Alt+F4');
});