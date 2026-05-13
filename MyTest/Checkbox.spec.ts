import {expect, test} from '@playwright/test'

test ('checkbox', async ({page}) => {

  await page.goto('https://demoqa.com/checkbox');
 
   await page.locator('.rc-tree-switcher.rc-tree-switcher_close').click();
   await page.locator('.rc-tree-checkbox').first().click();
   

   let resultlist: string [] = ['desktop','documents','notes','workspace','office'];

   for (let item of resultlist){

  await expect (page.locator('#result')).toContainText(item);

   }

});