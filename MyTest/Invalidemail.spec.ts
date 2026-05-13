import { test, expect } from '@playwright/test';



test('Invalid email', async ({ page }) => {  
    
await page.goto('https://demoqa.com/text-box');

await page.locator('#userName').fill('Jane Doe');
await page.locator('#userEmail').fill('ttest12344');
await page.locator('#submit').click();

await expect(page.locator('#userEmail')).toHaveClass(/field-error/);

});