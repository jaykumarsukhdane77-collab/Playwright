import { test, expect } from '@playwright/test'

test('test page', async ({ page }) => {

    await page.goto('https://learn-playwright.great-site.net/login');
    //await page.pause()
    await page.locator('.js-input-column').nth(0).click();
    await page.locator('.form-control').nth(0).fill('andbbdbs.com');
    await page.locator('#field-password').click()
    await page.locator('#field-password').fill('hhhdjdhd');
    //await page.pause()
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.screenshot)
    //await page.locator(link, )

})

test('page flipkart', async ({ page }) => {
    await page.goto("https://www.flipkart.com/")
    await page.locator('._1TOQfO').nth(0).click();
    await page.locator('//input[@class="r4vIwl BV+Dqf"]').fill("85755545515");
    await page.pause();
})