import { test, expect } from "@playwright/test";
import { loginPage } from '../Pages/loginPage'
import { homePage } from '../Pages/homePage'


test.describe("validate e2e placing order", async () => {
    test('complete order placement journey', async ({ page }) => {

        const homepage = new homePage(page);


        test.step("Verify search functionality on home page", async () => {

            await homepage.goto();
            await homepage.searchProduct(data.searchProduct)
            awaithomepage.clickProduct(data.productName)

        })
    });



})