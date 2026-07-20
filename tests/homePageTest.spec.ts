import test, { expect } from "@playwright/test";
import { HomePagePOM } from "../POM/HomePagePOM";
import { RegisterPagePOM } from "../POM/RegisterPagePOM";
import { LoginPagePOM } from "../POM/LoginPagePOM";
import { SearchPagePOM } from "../POM/SearchPagePOM";
import { addMultipleProducts, searchProducts } from "../Data Factory/ProductData.factory";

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

test('Verify to click on Register link', async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);
    const registerPage = new RegisterPagePOM(page);

    await homePage.clickOnRegisterLink();

    await expect(registerPage.checkRegisterTitle()).toBeVisible();
})

test(`Verify to click on Login link`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);
    const loginPage = new LoginPagePOM(page);

    await homePage.clickOnLoginLink();

    await expect(loginPage.getReturningCustomerTitle()).toBeVisible();
})

test(`Verify to search product with bank value`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);
    const searchPage = new SearchPagePOM(page);

    await homePage.clickOnSearchProductBtn();

    await expect(searchPage.getSearchTitle()).toHaveText('Search');
    await expect(searchPage.getNoProductFoundMessage()).toHaveText('There is no product that matches the search criteria.');
})

test(`Verify To Search Product`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);
    const searchPage = new SearchPagePOM(page);

    // Get Product data from data factory
    const productName = searchProducts().searchProduct;

    // Actions
    await homePage.enterProductIntoSearchbar(productName);
    await homePage.clickOnSearchProductBtn();

    await expect(searchPage.getSearchTitle()).toHaveText(`Search - ${productName}`);

    const searchResults = await searchPage.getListOfSearchProducts().all();
    console.log(`Number of products found : ${searchResults.length}`);

    for (const product of searchResults) {
        await expect(product).toContainText(productName);
        console.log(await product.innerText());
    }
})

test.only(`Verify to Add Multiple Products`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    // Get Product data from data factory
    const productList = addMultipleProducts().addToCartProduct;

    // Actions
    for (const product of productList) {
        await homePage.clickOnAddToCartBtn(product);
    }

    await homePage.clickOnMiniCartBtn();
})