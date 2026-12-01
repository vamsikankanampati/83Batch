import {test} from '@playwright/test';

test('drag and drop test', async ({ page }) => {
  await page.goto('https://jqueryui.com/droppable/');
  await page.waitForTimeout(3000);
  console.log('Application Opened');
  //Enter into Frame
  const frame = page.frameLocator('.demo-frame');
  await frame.locator('#draggable').dragTo(frame.locator('#droppable'));
  console.log('Drag and drop performed');
  await page.waitForTimeout(3000); 
  
});