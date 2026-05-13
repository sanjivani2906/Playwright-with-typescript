import {test, expect} from '@playwright/test';


test('TC17 Dismiss Confirm', async ({ page }) => {

await page.goto('https://demoqa.com/alerts');

page.once('dialog', async dialog => {
await dialog.dismiss();
});

await page.locator('#confirmButton').click();
await expect(page.locator('#confirmResult')).toContainText('You selected Cancel');
});

//----------------------------------------------------------------

// test('TC17',  async({page})=>{

// await page.goto('https://demoqa.com/alerts');

// page.on('dialog', async dialog => {     //This listens for any dialog/popup that appears on the page. 

// //dialog.type()-->Returns the type of dialog as a string
// //toContain('alert') --> Checks that the dialog type is an alert
// //dialog.type() returns:'alert', 'confirm', 'prompt'


// expect (dialog.type()).toContain('confirm')  
// expect (dialog.message()).toContain('Do you confirm action?');   //dialog.message()--->Returns the text message shown inside the dialog

// //await dialog.accept();

// await dialog.dismiss();

// })

// await page.locator('#confirmButton').click();
// await page.waitForTimeout(5000);
// await expect (page.locator('#confirmResult')).toContainText('You selected Cancel');

// });