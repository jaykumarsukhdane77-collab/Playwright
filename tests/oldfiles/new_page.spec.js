import { test, expect } from '@playwright/test';
import { promises } from 'dns';

test('Multi page handling', async ({ page, context }) => {
    await page.goto('https://learn-playwright.great-site.net');

    const Link_locator = page.locator('a[href="https://www.prestashop-project.org/"]')

    const [newpage] = await Promise.all([

        context.waitForEvent('page'), await Link_locator.click()
     
    ])

    console.log(await newpage.title())

    await expect(newpage).toHaveTitle('PrestaShop Project - Open Source e-Commerce platform')
})