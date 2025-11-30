import { test } from "@playwright/test";


test(`Test to learn Xpath locators Selectors`,async ({page}) => { // page fixture


   await page.goto(`http://leaftaps.com/opentaps/control/main`)


  await page.locator(`//input[@id="username"]`).fill(`demosalesmanager`); 


  await page.locator(`//input[@id="password"]`).fill(`crmsfa`);


  await page.locator(`//input[@class="decorativeSubmit"]`).click();
  await page.locator(`//a[contains(text(),"CRM")]`).click()
  await page.locator(`//a[text()='Create Lead']`).click() 
  await page.locator(`//input[@id='createLeadForm_companyName']`).fill("TCS");
  await page.locator(`//input[@id='createLeadForm_firstName']`).fill("Aparna");
  await page.locator(`//input[@id='createLeadForm_lastName']`).fill("Balaji");

  //await page.locator(`//input[@class='smallSubmit']`).click();
  const dropdown= page.locator#createLeadForm_dataSourceId
  
})

