import {test, expect} from '@playwright/test'

test('datepicker', async ({page}) => {

await page.goto('https://demoqa.com/automation-practice-form');

await page.locator('#dateOfBirthInput').click();

await page.locator ('.react-datepicker__month-select').selectOption('2'); //select Mar Month give index (2)

await page.locator ('.react-datepicker__year-select').selectOption('1995');

await page.getByLabel('Choose Wednesday, March 22nd, 1995').click(); 

await expect (page.locator('#dateOfBirthInput')).toHaveValue('22 Mar 1995')


});