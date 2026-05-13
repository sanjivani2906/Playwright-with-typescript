import {test, expect} from '@playwright/test';

test('TC27', async({page})=>{

await page.goto('https://demoqa.com/books');

await page.locator('#searchBox').pressSequentially('Git');


await expect (page.locator('table tbody tr')).toContainText('Git Pocket Guide');





});