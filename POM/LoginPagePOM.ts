import { Locator, Page } from "@playwright/test";

export class LoginPagePOM {
    readonly returningCustomerTitle: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    // Locators
    constructor(private page: Page) {
        this.returningCustomerTitle = page.getByRole(`heading`, { name: `Returning Customer`, level: 2 });
        this.emailInput = page.locator('#input-email');
        this.passwordInput = page.locator('#input-password');
        this.loginButton = page.locator('input[type="submit"]');
    }

    // Actions
    enterEmail = (email: string) => this.emailInput.fill(email);
    enterPassword = (password: string) => this.passwordInput.fill(password);
    clickLoginBtn = () => this.loginButton.click();
}