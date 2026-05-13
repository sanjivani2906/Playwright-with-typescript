import {test , expect} from '@playwright/test';

test ('Tc10', async({page})=> {

await page.goto('https://demoqa.com/links');

//created

await page.getByRole('link', {name: 'Created'}).click();

await expect (page.locator('#linkResponse')).toContainText('201');

//no-content

//await page.getByRole('link', {name: 'No Content'}).click();

await page.locator('#no-content').click();

await expect(page.locator('#linkResponse')).toContainText('204');

//moved
await page.getByRole('link', {name: 'Moved'}).click();

await expect(page.locator('#linkResponse')).toContainText('301');


});