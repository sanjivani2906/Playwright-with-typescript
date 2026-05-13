import {test, expect , Browser, Page, Locator} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright' //we can import form @playwright/test as well as from playwright


test ('login test', async()=>{

   const browser:Browser = await chromium.launch({headless:false}); //browser launch

   const page:Page = await browser.newPage();   //Creates a new browser tab,page

   await page.goto("https://demo.nopcommerce.com/");


   //const signin: Locator = page.locator("//a[@href='/login']");
   //await signin.click();

   await page.getByRole("link", { name: 'Log in' }).click();

   const emailId:Locator = page.locator('#Email');
   const password:Locator = page.locator('#Password');
   const loginbtn:Locator = page.locator("//button[@class='button-1 login-button']");

   await emailId.fill("sanjivani.gite123@gmail.com");
   await password.fill("password123");
   await loginbtn.click();

 // we can use the below way as well to find the locator and enter the input.

    //await page.getByLabel('Email').fill('sanjivani.gite123@gmail.com');
    //await page.getByLabel('Password').fill('password123');


    //await browser.close();
    
});