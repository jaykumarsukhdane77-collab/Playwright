import { expect } from '@playwright/test';
export class loginPage {

    constructor(page) {
        this.page = page
        this.emailField = page.locator('#field-email');
        this.passwordField = page.locator('#field-password');
        this.submitButton = page.locator('#submit-login');
        this.usernametext = page.locator('.account span')
    }

    async goto() {

        await this.page.goto('https://learn-playwright.great-site.net/login')
    }

    async login(email, password, username) {

        await this.emailField.fill(email)
        await this.passwordField.fill(password)
        await this.submitButton.click();
        await expect(this.usernametext).toContainText(username);
    }
}