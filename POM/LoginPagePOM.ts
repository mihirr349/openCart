import { Locator, Page } from "@playwright/test";

export class LoginPagePOM {
    /* ===================== Locators ===================== */
    readonly returningCustomerTitle: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordLink: Locator;
    readonly continueBtn: Locator;
    readonly errorMsg: Locator;

    /* ===================== Constructor ===================== */
    constructor(private page: Page) {
        this.returningCustomerTitle = page.getByRole(`heading`, { name: `Returning Customer`, level: 2 });
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.forgotPasswordLink = page.locator(`//input[@name = 'password']/following-sibling::a`);
        this.continueBtn = page.getByRole('link', { name: 'Continue' });
        this.errorMsg = page.locator(`//ul[@class = 'breadcrumb']/following-sibling::div[contains(@class, 'alert')]`);
    }

    /* ===================== Action Methods ===================== */
    enterEmail = (email: string) => this.emailInput.fill(email);
    enterPassword = (password: string) => this.passwordInput.fill(password);
    clickLoginBtn = () => this.loginButton.click();
    clickOnForgotPasswordLink = () => this.forgotPasswordLink.click();
    clickOnContinueBtn = () => this.continueBtn.click();
}