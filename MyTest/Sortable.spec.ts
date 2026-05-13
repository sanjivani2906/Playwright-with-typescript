import {test, expect} from '@playwright/test'

test ('tc26' , async ({page}) => {

await page.goto('https://demoqa.com/sortable');

await page.waitForLoadState('domcontentloaded');


  //Original Order
  
  const listItems = page.locator('#demo-tabpane-list .list-group-item');  //used id then class inside that id
  const OriginalOrder = await listItems.allTextContents();
  await expect(OriginalOrder).toStrictEqual([ 'One', 'Two', 'Three', 'Four', 'Five', 'Six' ])
  console.log('Original order verified');

  // Drag  six to one
  const source = listItems.nth(5); // Six
  const target = listItems.nth(0); // One

  await source.hover();
  await page.mouse.down();
  await target.hover();
  await page.mouse.up();

  // Verify New Order
  const NewOrder = await listItems.allTextContents()
  await expect(NewOrder).toStrictEqual(['Six', 'One', 'Two', 'Three', 'Four', 'Five'])

});


