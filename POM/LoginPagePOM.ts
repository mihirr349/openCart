import { Locator, Page } from "@playwright/test";

export class LoginPagePOM {
    readonly returningCustomerTitle: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly continueBtn: Locator;
    readonly errorMsg: Locator;

    // Locators
    constructor(private page: Page) {
        this.returningCustomerTitle = page.getByRole(`heading`, { name: `Returning Customer`, level: 2 });
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.forgotPasswordLink = page.getByRole('link', { name: 'Forgotten Password' });
        this.continueBtn = page.getByRole('link', { name: 'Continue' });
        this.errorMsg = page.locator(`//ul[@class = 'breadcrumb']/following-sibling::div[contains(@class, 'alert')]`);
    }

    // Actions
    enterEmail = (email: string) => this.emailInput.fill(email);
    enterPassword = (password: string) => this.passwordInput.fill(password);
    clickLoginBtn = () => this.loginButton.click();
    clickOnForgotPasswordLink = () => this.forgotPasswordLink.click();
    clickOnContinueBtn = () => this.continueBtn.click();
}