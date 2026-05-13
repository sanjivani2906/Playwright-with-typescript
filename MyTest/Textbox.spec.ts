import { test, expect } from '@playwright/test';

//TC01 TextBox

test('Submit Text Box Form', async ({ page }) => {  //whne useing async ({ page }) , Playwright automatically creates the browser and page for you.
    
  await page.goto('https://demoqa.com/text-box');

  await page.getByPlaceholder('Full Name').fill('Jane Doe');
  await page.locator('#userEmail').fill('jane.doe@test.com');
  await page.locator('#currentAddress').fill('123 Main Street, Springfield');
  await page.locator('#permanentAddress').fill('456 Oak Avenue, Shelbyville');
  await page.locator('#submit').click();

  await expect(page.locator('#name')).toContainText('Jane Doe');
  await expect(page.locator('#email')).toContainText('jane.doe@test.com');



});