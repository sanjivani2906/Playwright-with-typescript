import {test, expect} from '@playwright/test';

test ('TC29', async({page})=>{

await page.goto('https://demoqa.com/register');


await page.locator('#firstname').fill('Test');
await page.locator('#lastname').fill('User');
await page.locator('#userName').fill('trainee_test_2025');
await page.locator('#password').fill('Test@12345');
await page.locator('#register').click();


await page.goto('https://demoqa.com/login');

await page.locator('#userName').fill('trainee_test_2025');
await page.locator('#password').fill('Test@12345');

await page.locator('#login').click();

  await expect(page).toHaveURL(/profile/);

});
