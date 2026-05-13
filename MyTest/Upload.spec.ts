import {test, expect} from '@playwright/test'

test ('fileupload' , async ({page}) => {

await page.goto('https://demoqa.com/upload-download');

await page.locator('#uploadFile').setInputFiles('/Users/sanjivani.gite/Downloads/sampleFile.jpeg'); 

await expect(page.locator('#uploadedFilePath')).toContainText('sampleFile.jpeg');



});


