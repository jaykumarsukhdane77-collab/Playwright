import { test, expect } from '@playwright/test'
import { loginPage } from '../Pages/loginPage.js'

test('Login with correct username and password', async ({ page }) => {

    const loginpage = new loginPage(page);

    const email = "kondurianirudhchakravarthi@gmail.com"
    const password = "Learn@1234"
    const username = "Anirudh Konduri"
    await loginpage.goto()
    await loginpage.login(email, password, username)
})