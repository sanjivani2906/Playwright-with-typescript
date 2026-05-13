import {test, expect} from '@playwright/test';

test('TC23', async ({page})=>{

await page.goto('https://demoqa.com/auto-complete');


//select red

await page.locator('#autoCompleteMultipleInput').fill('Red');
await page.waitForSelector('.auto-complete__menu')
// const menu = await page.locator('.auto-complete__menu').innerHTML() //--->innerhtml used to print the hindden elements
// console.log(menu)
await page.locator('.auto-complete__option').filter({ hasText: 'Red' }).click();


//select blue
await page.locator('#autoCompleteMultipleInput').fill('Blue');
await page.waitForSelector('.auto-complete__menu');
await page.locator('.auto-complete__option').filter({ hasText: 'Blue' }).click();


//select Green

await page.locator('#autoCompleteMultipleInput').fill('Green');
await page.waitForSelector('.auto-complete__menu');
await page.locator('.auto-complete__option').filter({ hasText: 'Green' }).click();


 // Verify all 3 chips are added
  const chips = page.locator('.auto-complete__multi-value__label');
  await expect(chips).toHaveCount(3);
  await expect(chips.nth(0)).toHaveText('Red');
  await expect(chips.nth(1)).toHaveText('Blue');
  await expect(chips.nth(2)).toHaveText('Green');

 // Verify Blue chip exists before removing
   const blueChip = page.locator('.auto-complete__multi-value').filter({ hasText: 'Blue' });

  // Verify Blue chip exists before removing
  await expect(blueChip).toBeVisible();

  // Click the X button inside Blue chip
  await blueChip.locator('.auto-complete__multi-value__remove').click();

 //  Verify Blue is completely removed
  await expect(page.locator('.auto-complete__multi-value').filter({ hasText: 'Blue' })).not.toBeVisible();

 //print all remianing selections
  const finalChips = await chips.allTextContents();
  console.log('Remaining chips after removing Blue:', finalChips);


});