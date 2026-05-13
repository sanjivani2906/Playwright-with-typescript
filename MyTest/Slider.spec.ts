import {test, expect} from '@playwright/test'

test('tc22', async ({page}) => {

await page.goto('https://demoqa.com/slider');


await page.locator('.range-slider.range-slider--primary').fill('75');

await expect (page.locator('#sliderValue')).toHaveValue('75');


});