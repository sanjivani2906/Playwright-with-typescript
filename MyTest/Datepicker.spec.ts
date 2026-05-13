import {test, expect} from '@playwright/test';
 //import { DateTime } from 'luxon';

test ('TC21 Date picker' , async ({page}) => {

await page.goto('https://demoqa.com/date-picker');

await page.locator('#datePickerMonthYearInput').click();

//const PrevButton = page.locator('.react-datepicker__navigation.react-datepicker__navigation--previous');

//let dateToSelect = 'February 2023';

//const formattedMonth = DateTime.fromFormat(dateToSelect, "MMMM, yyyy");

await page.locator('.react-datepicker__month-select').selectOption('1');

await page.locator('.react-datepicker__year-select').selectOption('2023');

await page.getByLabel('Choose Tuesday, February 14th, 2023').click();

await expect (page.locator('#datePickerMonthYearInput')).toHaveValue('02/14/2023');


});