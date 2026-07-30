import { Locator, Page } from "@playwright/test";

export class ForgotPasswordPagePOM {

    /* ===================== Locators ===================== */
    readonly forgotPasswordTitle: Locator;
    readonly email: Locator;
    readonly backBtn: Locator;
    readonly continueBtn: Locator;

    /* ===================== Constructor ===================== */
    constructor(page: Page) {
        this.forgotPasswordTitle = page.getByRole('heading', { name: 'Forgot Your Password?' });
        this.email = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.backBtn = page.getByRole('link', { name: 'Back' });
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
    }

    /* ===================== Action Methods ===================== */
    enterEmail = (email: string) => this.email.fill(email);
    clickOnBackBtn = () => this.backBtn.click();
    clickOnContinueBtn = () => this.continueBtn.click();
}