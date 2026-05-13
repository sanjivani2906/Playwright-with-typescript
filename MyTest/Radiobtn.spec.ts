import {test, expect} from '@playwright/test';


test ('TC05' , async ({page})=> {


await page.goto('https://demoqa.com/radio-button');
//await page.locator('label').click();
await page.getByLabel('Yes').click();

await expect (page.locator('.text-success')).toHaveText('Yes');

await page.getByLabel('Impressive').click();

await expect (page.locator('.text-success')).toHaveText('Impressive');

});