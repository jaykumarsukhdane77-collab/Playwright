import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://www.flipkart.com/');
    await page.getByRole('link', { name: 'My Profile My Profile' }).click();
    await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').click();
    await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').fill('9970704307');
    await page.getByRole('button', { name: 'Request OTP' }).click();


});