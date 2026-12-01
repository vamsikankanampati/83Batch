import {test} from '@playwright/test';

test('Window Handler', async ({ page, browser }) => {
  const tab1 = await browser.newContext(); //one tab
  const tab1page = await tab1.newPage(); //new page
  await tab1page.goto('C:/Users/kankanv/Downloads/multiplewindows.html'); //open application
  await tab1page.waitForTimeout(3000);
  console.log('Tab 1 page loaded');
  const [tab2] = await Promise.all([
    tab1.waitForEvent('page'),
    tab1page.click("//button[@id='btn2']"), //assuming the button opens a new window
                  ]);
  console.log('Tab 2 page loaded');
 await tab2.waitForTimeout(3000);
 const [tab3] = await Promise.all([
   tab1.waitForEvent('page'),
   tab1page.click("//button[@id='btn3']"), //assuming the button opens another new window
 ]);
 console.log('Tab 3 page loaded');
 await tab3.waitForTimeout(3000);
 //navigate to 1st tab
 await tab1page.bringToFront();
 console.log('Navigated back to Tab 1');
 await tab1page.waitForTimeout(3000);
 //navigate to 2nd tab
 await tab2.bringToFront();
 console.log('Navigated to Tab 2');
 await tab2.waitForTimeout(3000);
 //navigate to 3rd tab
 await tab3.bringToFront();
 console.log('Navigated to Tab 3');
 await tab3.waitForTimeout(3000);

});