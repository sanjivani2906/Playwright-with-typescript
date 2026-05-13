import{test, expect} from '@playwright/test';

test('TC16 Accept Alert', async ({ page }) => {

await page.goto('https://demoqa.com/alerts');

page.once('dialog', async dialog => {

expect(dialog.message()).toContain('You clicked a button');
await dialog.accept();


});
await page.locator('#alertButton').click();
});



//___________________________________________________________
// test('TC16', async({page})=>{

// await page.goto('https://demoqa.com/alerts');


// //page.on → listens for every dialog event
// //dialog → represents the alert popup
// //dialog.type() returns:'alert', 'confirm', 'prompt'

// page.on('dialog', async dialog=>{
// expect (dialog.type()).toContain('alert')
// expect(dialog.message()).toContain('You clicked a button');
// await dialog.accept();

// })

// await page.locator('#alertButton').click();
// await page.waitForTimeout(5000);

// });
