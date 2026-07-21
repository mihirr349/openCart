import test, { expect, Page } from "@playwright/test";
import { HomePagePOM } from "../POM/HomePagePOM";
import { RegisterPagePOM } from "../POM/RegisterPagePOM";
import { LoginPagePOM } from "../POM/LoginPagePOM";
import { SearchPagePOM } from "../POM/SearchPagePOM";
import { addMultipleProducts, addOneProduct, searchProducts } from "../Data Factory/ProductData.factory";
import { ProductDetails } from "../Data Object/ProductDetails.type";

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

test(`Verify that user is able to add to cart product`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    // Get Product data from data factory
    const productList = addOneProduct().addToCartProduct;

    // Actions
    for (const product of productList) {
        await homePage.clickOnAddToCartBtn(product);
    }

    await homePage.clickOnMiniCartBtn();

    for (const product of productList) {
        expect(await homePage.miniCartItems(product).all(), `Product ${product} not found in cart!`)
    }
});

test(`Verify that user is able to add multiple products to cart`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    // Get Product data from data factory
    const productList = addMultipleProducts();

    // Actions
    for (const product of productList) {
        const productName = product.addToCartProduct[0];
        await homePage.clickOnAddToCartBtn(productName);
    }

    await homePage.clickOnMiniCartBtn();

    for (const product of productList) {
        const productName = product.addToCartProduct[0];
        expect(await homePage.miniCartItems(productName).all(), `Product ${productName} not found in cart!`)
    }
});

test.only(`Verify Add to Cart based on product quantity`, async ({ page }) => {

    // Navigate to URL
    await page.goto('https://naveenautomationlabs.com/opencart/');

    // Initiate POM
    const homePage = new HomePagePOM(page);

    // Get Product data from data factory
    const productList = addMultipleProducts();

    for (const product of productList) {
        const quantity = product.quantity;
        const productName = product.addToCartProduct[0];

        // Add to cart based on the product quantity
        for (let i = 0; i < quantity; i++) {
            await homePage.clickOnAddToCartBtn(productName);
        }
    }

    // Verify items in mini cart
    await homePage.clickOnMiniCartBtn();

    for (const product of productList) {
        const productName = product.addToCartProduct[0];
        expect(await homePage.miniCartItems(productName).all(), `Product ${productName} not found in cart!`);
    }

    await calculateTotalPrice(page, productList);
});

/* ===================== Helper Methods ===================== */
async function calculateTotalPrice(page: Page, products: ProductDetails[]) {

    // Step 1: Initialize POM
    const homePage = new HomePagePOM(page);

    // Step 2: Calculate SubTotal (price × quantity for each item)
    const actualSubTotal = await homePage.getSubTotalPrice();
    let expectedSubTotal = 0.0;

    for (const product of products) {
        let withoutTax = parseFloat(product.withoutTax);
        let quantity = product.quantity;
        expectedSubTotal += withoutTax * quantity;
    }

    expect(actualSubTotal.toString, `Sub Total price is not matching, expected $${expectedSubTotal}, but found ${actualSubTotal.toString}`);

    // Step 3: Calculate total quantity across all items for Eco Tax calculation
    const actualEcoTax = await homePage.getEcoTaxPrice();
    let totalQuantity = 0;

    for (const product of products) {
        totalQuantity += product.quantity;
    }

    // Step 4: Calculate Eco Tax ($2 per quantity)  
    let expectedEcoTax = 2.0 * totalQuantity;
    expect(actualEcoTax.toString, `Eco Tax price is not matching, expected $${expectedEcoTax}, but found ${actualEcoTax.toString}`);

    // Step 5: Calculate VAT (20% of SubTotal only, not including eco tax)
    const actualVat = await homePage.getVatPrice();
    let expectedVat = expectedSubTotal * 0.20;

    expect(actualVat.toString, `VAT price is not matching, expected $${expectedVat}, but found ${actualVat.toString}`);

    // Step 6: Calculate Final Total (SubTotal + Eco Tax + VAT)
    const actualTotal = await homePage.getTotalPrice();
    let expectedTotal = expectedSubTotal + expectedEcoTax + expectedVat;

    expect(actualTotal.toString, `Actual price is not matching, expected $${expectedTotal}, but found ${actualTotal.toString}`);
}