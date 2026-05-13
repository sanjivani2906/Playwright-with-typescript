import {test , expect} from '@playwright/test';

test('TC18', async ({page})=>{


await page.goto('https://demoqa.com/alerts');

page.once('dialog' , async dialog => {

await dialog.accept('DemoQA Trainee');

});

await page.locator('#promtButton').click();
expect (page.locator('#promptResult')).toContainText('You entered DemoQA Trainee');

});