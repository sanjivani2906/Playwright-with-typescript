import {test , expect} from '@playwright/test';

test('TC14', async ({page})=>{

await page.goto('https://demoqa.com/automation-practice-form');

await page.locator('#submit').click();

await expect(page.locator('#firstName')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

await expect(page.locator('#lastName')).toHaveCSS('border-color', 'rgb(220, 53, 69)');

const radiobtn = await page.locator("//input[@type='radio']").all();

for (const li of radiobtn){

await expect (li).toHaveCSS('border-color','rgb(220, 53, 69)');

};


await expect(page.getByPlaceholder('Mobile Number')).toHaveCSS('border-color','rgb(220, 53, 69)');

await expect(page.locator('.modal-content')).not.toBeVisible();

});