import {test , expect} from '@playwright/test';

test('TC19', async({page})=>{

await page.goto('https://demoqa.com/browser-windows');


  const [newTab] = await Promise.all([   //await Promise.all-->runs multiple async operations simultaneously and waits for ALL of them to complete.
    page.context().waitForEvent('page'),   // wait for new tab to open
    page.locator('#tabButton').click()     // click that opens new tab
  ]);

  // Wait for new tab to fully load
  await newTab.waitForLoadState();

  // Verify the new tab title
  await expect(newTab.locator('#sampleHeading')).toHaveText('This is a sample page');
});





