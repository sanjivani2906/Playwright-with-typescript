import {test , expect} from '@playwright/test';

test('TC13' , async ({page})=>{

await page.goto('https://demoqa.com/automation-practice-form');


await page.locator('#firstName').fill('Rahul');
await page.locator('#lastName').fill('Sharma');
await page.getByPlaceholder('name@example.com').fill('rahul.sharma@test.com');
await page.locator('label[for="gender-radio-1"]').click();
await page.getByPlaceholder('Mobile Number').fill('9876543210');

//select birthdate 
await page.locator('#dateOfBirthInput').click();
await page.locator ('.react-datepicker__month-select').selectOption('0'); 
await page.locator ('.react-datepicker__year-select').selectOption('2000');

await page.waitForTimeout(500);

await page.getByLabel('Choose Saturday, January 15th, 2000').click(); 
//await page.getByText('15').click(); 

await page.waitForTimeout(500);


//select value while entering the text

await page.locator('#subjectsInput').fill('Computer');

// Wait for the dropdown list to appear
await page.waitForSelector('.subjects-auto-complete__menu');

// Click the exact matching option
await page.locator('.subjects-auto-complete__menu').filter({ hasText: 'Computer Science' }).click();



//select checkbox
await page.locator('label[for="hobbies-checkbox-2"]').click();
await page.locator('label[for="hobbies-checkbox-3"]').click();
//await page.getByText('Reading').click();
//await page.getByText('Music').click();

//upload file
await page.locator('#uploadPicture').setInputFiles('/Users/sanjivani.gite/Downloads/sampleFile.jpeg');

//add address
await page.getByPlaceholder('Current Address').fill('Flat 4B, Tech Park, Pune');

//select dropdown state

// await page.getByText('Select State').click();
await page.locator('#state').click();
await page.getByText('Rajasthan').click();


//select dropdown city
await page.locator('#city').click();
await page.getByText('Jaipur').click();


//submit
await page.locator('#submit').click();

await expect(page.locator('.modal-content')).toContainText('Thanks for submitting the form');
});


//for state and city use seletc option code...retry this one again.