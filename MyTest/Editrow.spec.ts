import {test, expect} from '@playwright/test'

test ('editrow', async ({page})=> {


await page.goto('https://demoqa.com/webtables');

await page.locator('#edit-record-1').click();
await page.getByPlaceholder('Salary').fill('99000');
await page.getByPlaceholder('Department').fill('Leadership');
await page.locator('#submit').click();

await expect(page.locator('.table')).toContainText('99000');
await expect(page.locator('.table')).toContainText('Leadership');

});