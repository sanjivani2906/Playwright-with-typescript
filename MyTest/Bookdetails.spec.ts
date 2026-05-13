import {test, expect} from '@playwright/test';

test ('TC28', async({page})=>{

await page.goto('https://demoqa.com/books');



  // Step 2: Click on 'Git Pocket Guide' book title
  const book = page.getByRole('link', { name: 'Git Pocket Guide' })
  await expect(book).toBeVisible();
  await book.click();


//Verify Title
const title = page.locator('#title-wrapper #userName-value');  //used two id here..used css locator
  await expect(title).toBeVisible();
  await expect(title).toHaveText('Git Pocket Guide');

  // Verify Subtitle
  const subtitle = page.locator('#subtitle-wrapper #userName-value');
  await expect(subtitle).toBeVisible();
  await expect(subtitle).not.toBeEmpty();

  // Verify Author
  const author = page.locator('#author-wrapper #userName-value');
  await expect(author).toBeVisible();
  await expect(author).toHaveText('Richard E. Silverman');

  // Verify Publisher
  const publisher = page.locator('#publisher-wrapper #userName-value');
  await expect(publisher).toBeVisible();
  await expect(publisher).toHaveText("O'Reilly Media");

  // Verify Total Pages
  const totalPages = page.locator('#pages-wrapper #userName-value');
  await expect(totalPages).toBeVisible();
  await expect(totalPages).toHaveText('234');

  // Verify Description
  const description = page.locator('#description-wrapper #userName-value');
  await expect(description).toBeVisible();
  await expect(description).not.toBeEmpty();

  // Verify Website link
  const website = page.locator('#website-wrapper #userName-value');
  await expect(website).toBeVisible();
  await expect(website).toHaveText('http://chimera.labs.oreilly.com/books/1230000000561/index.html');

});


