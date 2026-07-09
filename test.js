import { test, expect } from '@playwright/test';

test('Flipkart Sign Up', async ({ page }) => {

  await page.goto('https://www.flipkart.com/');

  // Close login popup
  await page.locator("//span[@role='button']").click();

  // Hover on Login
  await page.locator("//a[@title='Login']").hover();

  // Click Sign Up
  await page.locator("//a[@title='Sign Up']/span[contains(text(),'Sign Up')]").click();

  // Wait for Sign Up page
  //await page.waitForURL("**/account/login?signup=true**");

  // Enter Mobile Number
  await page.locator("//input[@type='text' and @maxlength='10']").fill("9442392745");
  // Click Continue
  await page.locator("//button[@type='submit']//span[contains(text(),'CONTINUE')]").click();

  await page.waitForTimeout(5000);

});
