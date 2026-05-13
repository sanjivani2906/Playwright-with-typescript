import {test , expect} from '@playwright/test'

test ('TC04' , async ({page}) => {
   

   await page.goto('https://demoqa.com/checkbox');


      await page.locator('.rc-tree-switcher.rc-tree-switcher_close').click();

     await page.locator('.rc-tree-switcher.rc-tree-switcher_close').nth(1).click();
 
    // await page.pause();
    
    await page.getByRole('checkbox', { name: 'Select WorkSpace' }).click();
    await expect (page.locator('#result')).toContainText('workspace');
    await page.getByRole('checkbox', { name: 'Select WorkSpace' }).click();
    await expect (page.locator('#result')).not.toBeVisible();

});

