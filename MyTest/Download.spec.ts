
import {test , expect} from '@playwright/test';

test('Download file' , async({page}) =>{


await page.locator('https://demoqa.com/upload-download');

// Start waiting for download before clicking. Note no await.
const downloadPromise = page.waitForEvent('download');  //creating listner for downlaod event
await page.locator('#downloadButton').click();
const download = await downloadPromise; //waiting for the download object


// Wait for the download process to complete and save the downloaded file somewhere.
await download.saveAs('/Users/sanjivani.gite/Downloads/sampleFile.jpeg'); //local path

});