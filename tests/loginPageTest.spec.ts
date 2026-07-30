import test, { expect, Page } from "@playwright/test";
import { FORGOT_PASSWORD_URL, LOGIN_URL, REGISTER_URL } from "../config/envConfig";
import { LoginPagePOM } from "../POM/LoginPagePOM";
import { LoginData } from "../Data Object/LoginData.type";
import { InvalidPassword, UnregisteredUser, ValidUser } from "../Data Factory/LoginData.factory";
import { RegisterPagePOM } from "../POM/RegisterPagePOM";
import { ValidRegisterData } from "../Data Factory/RegisterData.factory";
import { registeredUserData } from "../config/config";
import fs from 'fs';
import { MyAccountPagePOM } from "../POM/MyAccountPagePOM";
import { HomePagePOM } from "../POM/HomePagePOM";
import { ForgotPasswordPagePOM } from "../POM/ForgotPasswordPagePOM";

test(`Login with blank user`, async ({ page }) => {

    // Redirect to URL
    await page.goto(LOGIN_URL);

    // Initiate POM
    const loginPage = new LoginPagePOM(page);

    // Verify error message
    await loginPage.clickLoginBtn();
    await expect(loginPage.errorMsg).toBeVisible();
    await expect(loginPage.errorMsg).toHaveText('Warning: No match for E-Mail Address and/or Password.');
});

test(`Verify to login With Not Registered User`, async ({ page }) => {

    // Register and logout user before test
    await registerAndLogoutUser(page);

    // Redirect to Account URL
    await page.goto(LOGIN_URL);

    // Initiate POM
    const loginPage = new LoginPagePOM(page);

    // get user data from data factory
    const user = UnregisteredUser();

    // fill login form
    await fillLoginForm(page, user);

    // Verify error message
    await expect(loginPage.errorMsg).toBeVisible();
    await expect(loginPage.errorMsg).toHaveText('Warning: No match for E-Mail Address and/or Password.');
});

test('Verify to login with Invalid Password', async ({ page }) => {

    // Register and logout user before test
    await registerAndLogoutUser(page);

    // Redirect to Account URL
    await page.goto(LOGIN_URL);

    // Initiate POM
    const loginPage = new LoginPagePOM(page);

    // get user data from data factory
    const user = InvalidPassword();

    // fill login form
    await fillLoginForm(page, user);

    // Verify error message
    await expect(loginPage.errorMsg).toBeVisible();
    await expect(loginPage.errorMsg).toHaveText('Warning: No match for E-Mail Address and/or Password.');
});

test('Verify to login with Valid user', async ({ page }) => {

    // Register and logout user before test
    await registerAndLogoutUser(page);

    // Redirect to Account URL
    await page.goto(LOGIN_URL);

    // Initiate POM
    const myAccountPage = new MyAccountPagePOM(page);

    // get user data from data factory
    const user = ValidUser();

    // fill login form
    await fillLoginForm(page, user);

    // Verify error message
    await expect(myAccountPage.myAccountTitle).toBeVisible();
    await expect(myAccountPage.myAccountTitle).toHaveText('My Account');
});

test('Verify to click on continue btn', async ({ page }) => {

    // Redirect to Account URL
    await page.goto(LOGIN_URL);

    // Initiate POM
    const loginPage = new LoginPagePOM(page);
    const registerPage = new RegisterPagePOM(page);

    // Click on Continue button and verify the register account title on Register page
    await loginPage.clickOnContinueBtn();
    await expect(registerPage.registerAccountTitle).toBeVisible();
    await expect(registerPage.registerAccountTitle).toHaveText('Register Account');
});

test.only('Verify to click on Forgot password link', async ({ page }) => {

    // Redirect to Account URL
    await page.goto(LOGIN_URL);

    // Initiate POM
    const loginPage = new LoginPagePOM(page);
    const forgotPasswordPage = new ForgotPasswordPagePOM(page);

    // Click on Forgot password link and verify the forgot password title on Forgot password page
    await loginPage.clickOnForgotPasswordLink();
    await expect(page).toHaveURL(FORGOT_PASSWORD_URL);
    await expect(forgotPasswordPage.forgotPasswordTitle).toBeVisible();
    await expect(forgotPasswordPage.forgotPasswordTitle).toHaveText('Forgot Your Password?');
})

async function fillLoginForm(page: Page, user: LoginData) {

    // Initiate POM
    const loginPage = new LoginPagePOM(page);

    // fill form
    await loginPage.enterEmail(user.email);
    await loginPage.enterPassword(user.password);
    await loginPage.clickLoginBtn();
}

async function registerAndLogoutUser(page: Page) {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);
    const homePage = new HomePagePOM(page);

    // get data from data factory
    const user = ValidRegisterData();

    // Actions
    await registerPage.enterFirstName(user.firstName);
    await registerPage.enterLastName(user.lastName);
    await registerPage.enterEmail(user.email);
    await registerPage.enterTelephone(user.telephone);
    await registerPage.enterPassword(user.password);
    await registerPage.enterConfirmPassword(user.confirmPassword);
    await registerPage.selectSubscribeOption(user.subscribe);
    await registerPage.checkPrivacyPolicy();
    await registerPage.clickContinueBtn();

    // Verify Account Created
    await expect(registerPage.accountCreated).toBeVisible();

    // Save register data to JSON file
    fs.writeFileSync(registeredUserData, JSON.stringify(user, null, 2));

    // click on Logout link
    await homePage.clickOnLogoutLink();
};