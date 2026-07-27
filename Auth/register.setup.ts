
import { expect, test as setup } from '@playwright/test';
import { REGISTER_URL } from '../config/envConfig';
import { RegisterPagePOM } from '../POM/RegisterPagePOM';
import { ValidRegisterData } from '../Data Factory/RegisterData.factory';
import { getAuthFilePath, getTestDataFilePath } from '../utils/FilePathHelper';
import fs from 'fs';

setup('register', async ({ page }) => {

    // Redirect to Register Page URL
    await page.goto(REGISTER_URL);

    // Initiate POM
    const registerPage = new RegisterPagePOM(page);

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
    fs.writeFileSync(getTestDataFilePath('registerUser'), JSON.stringify(user, null, 2));

    // Save state
    await page.context().storageState({
        path: getAuthFilePath('registerUser')
    });
});