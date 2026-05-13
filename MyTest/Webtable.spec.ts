import {test, expect} from '@playwright/test'

test('webtable' , async ({page}) => {

await page.goto('https://demoqa.com/webtables');

await page.locator('#addNewRecordButton').click();
await page.locator('#firstName').fill('Aisha');
await page.locator('#lastName').fill('Khan');
await page.locator('#userEmail').fill('aisha@test.com');
await page.locator('#age').fill('28');
await page.locator('#salary').fill('50000');
await page.getByPlaceholder('Department').fill('QA');

await page.locator('#submit').click();

await page.locator('#searchBox').fill('Aisha');

await expect(page.locator('.table')).toContainText('Aisha');


//row count is pending..to check only one row is visible

});