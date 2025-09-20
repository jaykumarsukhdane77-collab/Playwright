import { expect } from '@playwright/test'

class homePage {

    constructor(page) {
        this.page = page;
        this.searchBox = page.getByplaceholder("Search our catalog");
        this.searchTitle = page.locator('h3 product-title')

    }
    async goto() {
        this.page.goto('https://learn-playwright.great-site.net/')
    }

    async searchPrduct(productName) {

        await this.searchBox.fill(productName);
        await this.searchBox.press('Enter')
    }

    async clickProduct() {
        await this.searchTitle.filter({ hasText: productName }).click()
    }
}