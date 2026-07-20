import { Locator, Page } from "@playwright/test";

export class LoginPagePOM {
    readonly returningCustomerTitle: Locator;

    // Locators
    constructor(private page: Page) {
        this.returningCustomerTitle = page.getByRole(`heading`, { name: `Returning Customer`, level: 2 })
    }

    // Actions
    getReturningCustomerTitle = () => this.returningCustomerTitle;
}