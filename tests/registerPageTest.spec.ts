import test, { expect, Page } from "@playwright/test";
import { REGISTER_URL } from "../config/envConfig";
import { RegisterPagePOM } from "../POM/RegisterPagePOM";
import { RegisterDetails } from "../Data Object/RegisterData.type";
import { AlphaNumericPhoneNumber, PasswordAndConfirmPasswordNotMatched, ValidRegisterData } from "../Data Factory/RegisterData.factory";

test(`Verify Register Account title`, async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

    await expect(registerPage.registerAccountTitle).toBeVisible();
    await expect(registerPage.registerAccountTitle).toHaveText('Register Account');
});

test(`Verify to click on Continue button with blank value`, async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

    // Actions
    await registerPage.clickContinueBtn();
    await expect(registerPage.errorMsg).toBeVisible();
    await expect(registerPage.errorMsg).toHaveText('Warning: You must agree to the Privacy Policy!');
});

test('Verify that password and Confirm Password Not Matched', async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

    // get data from data factory
    const user = PasswordAndConfirmPasswordNotMatched();

    // Actions
    await fillRegisterForm(page, user);
    await registerPage.clickContinueBtn();
    await expect(registerPage.confirmPasswordError).toBeVisible();
    await expect(registerPage.confirmPasswordError).toHaveText('Password confirmation does not match password!');
})

test('Verify To Enter Alphabetical Values In Phone Number', async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

    // get data from data factory
    const user = AlphaNumericPhoneNumber();

    // Actions
    await fillRegisterForm(page, user);
    await registerPage.clickContinueBtn();
    await expect(registerPage.telephoneError).toBeVisible();
    await expect(registerPage.telephoneError).toHaveText('Telephone does not appear to be valid!');
})

test('Verify that privacy policy checkbox not checked', async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

    // get data from data factory
    const user = ValidRegisterData();

    // Actions
    await fillRegisterForm(page, user);
    await registerPage.clickContinueBtn();
    await expect(registerPage.errorMsg).toBeVisible();
    await expect(registerPage.errorMsg).toHaveText('Warning: You must agree to the Privacy Policy!');
})

test('Verify that privacy policy checkbox is checked', async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

    // get data from data factory
    const user = ValidRegisterData();

    // Actions
    await fillRegisterForm(page, user);
    await registerPage.checkPrivacyPolicy();
    await registerPage.clickContinueBtn();

    await expect(registerPage.accountCreated).toBeVisible();
    await expect(registerPage.accountCreated).toHaveText('Your Account Has Been Created!');
})

async function fillRegisterForm(page: Page, registerDetails: RegisterDetails) {
    const registerPage = new RegisterPagePOM(page);
    await registerPage.enterFirstName(registerDetails.firstName);
    await registerPage.enterLastName(registerDetails.lastName);
    await registerPage.enterEmail(registerDetails.email);
    await registerPage.enterTelephone(registerDetails.telephone);
    await registerPage.enterPassword(registerDetails.password);
    await registerPage.enterConfirmPassword(registerDetails.confirmPassword);
    await registerPage.selectSubscribeOption(registerDetails.subscribe);
};