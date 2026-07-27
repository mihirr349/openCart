import test, { expect } from "@playwright/test";
import { LOGIN_URL } from "../config/envConfig";
import { LoginPagePOM } from "../POM/LoginPagePOM";

test.describe('Anonymous login page tests', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test(`Verify to Returning Customer title`, async ({ page }) => {

        // Redirect to URL
        await page.goto(LOGIN_URL);

        // Initiate POM
        const loginPage = new LoginPagePOM(page);

        // Verify Returning Customer title
        await expect(loginPage.returningCustomerTitle).toBeVisible();
        await expect(loginPage.returningCustomerTitle).toHaveText('Returning Customer');
    });
});

test(`Verify login using storage state`, async ({ page }) => {
    // Redirect to Account URL
    await page.goto('index.php?route=account/account');

    // Verify that we are on Account page and the heading is visible
    await expect(page).toHaveURL(/.*route=account\/account/);
    await expect(page.locator('#content h2').first()).toHaveText('My Account');
});

