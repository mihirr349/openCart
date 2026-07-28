import { test as setup, expect } from '@playwright/test';
import { LOGIN_URL } from '../config/envConfig';
import { LoginPagePOM } from '../POM/LoginPagePOM';
import fs from 'fs';
import { adminUserSession, registeredUserData } from "../config/config";

setup.describe('authenticate', () => {

    setup('Verify that user is able to login to the application', { tag: '@setup' }, async ({ page }) => {

        // Read user credentials from JSON file
        const testDataFile = registeredUserData;

        if (!fs.existsSync(testDataFile)) {
            throw new Error(`Registration data file not found at ${testDataFile}. Please run register setup first.`);
        }

        const user = JSON.parse(fs.readFileSync(testDataFile, 'utf-8'));

        // Redirect to Login Page URL
        await page.goto(LOGIN_URL);

        // Initialize POM
        const loginPage = new LoginPagePOM(page);

        // Actions
        await loginPage.enterEmail(user.email);
        await loginPage.enterPassword(user.password);
        await loginPage.clickLoginBtn();

        // Verify user is redirected to Account page
        await expect(page).toHaveURL(/.*route=account\/account/);

        // Save state
        await page.context().storageState({
            path: adminUserSession
        });
    })
});