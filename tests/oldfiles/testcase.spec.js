import { test, expect } from '@playwright/test'
const { chromium } = require('playwright')

test('opening the sample page', async ({ }) => {
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()
    const page1 = await context.newPage()
    const page2 = await context.newPage()
    //page
    await page.goto('https://www.google.com/')
    console.log(await page.title())
    await expect(page).toHaveTitle('Google')

    //page1
    await page1.goto('https://youtube.com')
    console.log(await page1.title())
    await expect(page1).toHaveTitle('YouTube')

    //page2
    await page2.goto('https://amazon.in')
    await expect(page2).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in')
    console.log(await page2.title())

});
