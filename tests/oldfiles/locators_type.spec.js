// CSS Locator rules
// if id is present --- #field-email
// If Class is present.  ------- .classname
// If Any attribute is present.  ----- input[name="email"]
// Parent -> child traversal.  ---- >>
// Text = text=Sign in
//*[@id="authentication"]

import { test, expect } from "@playwright/test";

test('open a opencart website', async ({ page }) => {

    await page.goto('https://www.opencart.com/');
    await expect(page.getByText('hidden-sm-down')).nth(0).click()


})
