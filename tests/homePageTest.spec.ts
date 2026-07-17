import test, { expect } from "@playwright/test";
import { HomePagePOM } from "../POM/HomePagePOM";
import { RegisterPagePOM } from "../POM/RegisterPagePOM";

test('Verify to select Euro currency', async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    await homePage.selectCurrency('Euro');

    expect(await homePage.getCurrencyLogo()).toEqual('€');
})

test('Verify to select Pound currency', async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    await homePage.selectCurrency('Pound');

    expect(await homePage.getCurrencyLogo()).toEqual('£');
})

test('Verify to select USD currency', async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    await homePage.selectCurrency('US Dollar');

    expect(await homePage.getCurrencyLogo()).toEqual('$');
})

test.only('Verify to click on Register link', async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);
    const registerPage = new RegisterPagePOM(page);

    await homePage.clickOnRegisterLink();

    await expect(registerPage.checkRegisterTitle()).toBeVisible();
})