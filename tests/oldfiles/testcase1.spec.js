import { test, expect } from '@playwright/test';

test('open a Google link', async ({ page }) => {
    await page.goto('https://www.google.com/');
    //await expect(page).toHaveURL('https://www.google.com/')
    //await expect(page.url().toHaveURL('https://www.google.com/'))
    await expect(page).toHaveTitle('Google')
    console.log(await page.title())

})

test('open a Amazon link', async ({ page }) => {
    await page.goto('https://amazon.in/');
    await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in')

    console.log(await page.title())

})

test('open a flipkart link', async ({ page }) => {
    await page.goto('https://www.flipkart.com/')
    await expect(page).toHaveURL('https://www.flipkart.com/')
    await expect(page).toHaveTitle('Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!')
    console.log(await page.title())

})

