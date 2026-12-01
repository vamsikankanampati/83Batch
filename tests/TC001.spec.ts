import {test, expect} from '@playwright/test';
test ('open application', async ({page}) => {
    await page.goto("https://sureshitacademy.in/hrms/login.php");
    await page.locator("xpath=//input[@class='btn'][@value='Continue']").click();
    await page.waitForTimeout(5000);
    await page.locator("xpath=//input[@name='txtUserName'][@class='loginText']").fill("sureshit");
    await page.locator("xpath=//input[@name='txtPassword'][@class='loginText']").fill("sureshit");
    await page.locator("xpath=//input[@type='Submit'][@class='button']").click();
    await page.locator("xpath=/html/body/div[4]/ul/li[1]/a/span").click();
    await page.waitForTimeout(10000);
})