import {test , expect} from '@playwright/test';

test('TC24', async({page})=>{


await page.goto('https://demoqa.com/accordian');


const section1Btn = page.getByRole('button', { name: 'What is Lorem Ipsum?' });
const section2Btn = page.getByRole('button', { name: 'Where does it come from?' });
const section3Btn = page.getByRole('button', { name: 'Why do we use it?' });

// Default open
await expect(section1Btn).toHaveAttribute('aria-expanded', 'true');

// Click section 2
await section2Btn.click();
await expect(section1Btn).toHaveAttribute('aria-expanded', 'false');
await expect(section2Btn).toHaveAttribute('aria-expanded', 'true');


// Click section 3
await section3Btn.click();
await expect(section2Btn).toHaveAttribute('aria-expanded', 'false');
await expect(section3Btn).toHaveAttribute('aria-expanded', 'true');



});