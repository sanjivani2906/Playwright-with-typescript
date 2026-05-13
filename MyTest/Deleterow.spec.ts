import {test , expect} from '@playwright/test'

test('deleterow' , async ({page})=> {


await page.goto('https://demoqa.com/webtables');

const initialRows = await page.locator('table tbody tr').count();

await page.locator('#delete-record-1').click();

await expect (page.locator('table tbody tr')).toHaveCount(initialRows-1);

await page.getByPlaceholder('Type to search').fill('Cierra');

await expect (page.locator('table tbody tr')).toHaveCount(0);

//OR create const for row locator

// await page.goto('https://demoqa.com/webtables');

// const rows = page.locator('table tbody tr');

// const initialRows = await rows.count();

// await page.locator('#delete-record-1').click();

// await expect (rows).toHaveCount(initialRows-1);

// await page.getByPlaceholder('Type to search').fill('Cierra');

// await expect (rows).toHaveCount(0);



});