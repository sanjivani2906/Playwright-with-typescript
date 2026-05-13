import {test , expect } from '@playwright/test';

test ('TC09' , async ({page})=> {

//Double click
await page.goto('https://demoqa.com/buttons');
await page.locator('#doubleClickBtn').dblclick();
 await expect (page.locator('#doubleClickMessage')).toHaveText('You have done a double click');


//Right click
await page.locator('#rightClickBtn').click({button: 'right'});
await expect (page.locator('#rightClickMessage')).toHaveText('You have done a right click');



//click me
await page.getByRole('button', { name: 'Click Me' }).last().click();
 await expect (page.locator('#dynamicClickMessage')).toContainText('You have done a dynamic click');


});


 