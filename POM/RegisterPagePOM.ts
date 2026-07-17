import { Locator, Page } from "@playwright/test";

export class RegisterPagePOM {
    readonly registerAccountTitle: Locator;

    constructor(private page: Page) {
        this.registerAccountTitle = page.getByText('Register Account');
    }

    // Action Method
    checkRegisterTitle = () => this.registerAccountTitle;
}