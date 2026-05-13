import {test, expect }  from '@playwright/test';

test('Tc25 Droppable' , async ({page}) => {

await page.goto('https://demoqa.com/droppable');

//Approch1

await page.locator("//div[@id='draggable']").dragTo(page.locator("//div[@id='simpleDropContainer']//div[@id='droppable']"));

await expect(page.locator("//div[@id='simpleDropContainer']//div[@id='droppable']")).toContainText('Dropped!');


//Arrproch2

//const Dragme = page.locator("//div[@id='draggable']");

//const Drop = page.locator("//div[@id='simpleDropContainer']//div[@id='droppable']");

//await Dragme.dragTo(Drop);

//await page.waitForTimeout(5000);

//await expect(Drop).toContainText('Dropped!');

//Approch 3

//await Dragme.hover();
//await page.mouse.down();
//await Drop.hover();
//await page.mouse.up();
//await expect(Drop).toContainText('Dropped!');

});

