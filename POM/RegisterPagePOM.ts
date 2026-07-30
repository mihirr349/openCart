import { Locator, Page } from "@playwright/test";

export class RegisterPagePOM {
    /* ===================== Locators ===================== */
    readonly registerAccountTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly telephoneInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly privacyPolicyCheckbox: Locator;
    readonly privacyPolictLink: Locator;
    readonly continueBtn: Locator;
    readonly accountCreated: Locator;

    // Errors
    readonly errorMsg: Locator;
    readonly firstNameError: Locator;
    readonly lastNameError: Locator;
    readonly emailError: Locator;
    readonly telephoneError: Locator;
    readonly passwordError: Locator;
    readonly confirmPasswordError: Locator;

    /* ===================== Constructor ===================== */
    constructor(private page: Page) {
        this.registerAccountTitle = page.getByText('Register Account');
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail' });
        this.telephoneInput = page.getByRole('textbox', { name: 'Telephone' });
        this.passwordInput = page.locator(`//input[@name = 'password']`);
        this.confirmPasswordInput = page.getByRole('textbox', { name: 'Password Confirm' });
        this.privacyPolicyCheckbox = page.locator(`//input[@name = 'agree']`);
        this.privacyPolictLink = page.getByText('Privacy Policy');
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
        this.accountCreated = page.getByText('Your Account Has Been Created!');

        // Errors
        this.errorMsg = page.locator(`//ul[@class = 'breadcrumb']/following-sibling::div[contains(@class, 'alert')]`);
        this.firstNameError = page.locator(`//input[@name = 'firstname']/following-sibling::div`);
        this.lastNameError = page.locator(`//input[@name = 'lastname']/following-sibling::div`);
        this.emailError = page.locator(`//input[@name = 'email']/following-sibling::div`);
        this.telephoneError = page.locator(`//input[@name = 'telephone']/following-sibling::div`);
        this.passwordError = page.locator(`//input[@name = 'password']/following-sibling::div`);
        this.confirmPasswordError = page.locator(`//input[@name = 'confirm']/following-sibling::div`);
    }

    /* ===================== Dynamic Locators ===================== */
    readonly subscribeBtn = (option: string) => this.page.getByRole('radio', { name: option });

    /* ===================== Action Methods ===================== */
    enterFirstName = (firstName: string) => this.firstNameInput.fill(firstName);
    enterLastName = (lastName: string) => this.lastNameInput.fill(lastName);
    enterEmail = (email: string) => this.emailInput.fill(email);
    enterTelephone = (telephone: string) => this.telephoneInput.fill(telephone);
    enterPassword = (password: string) => this.passwordInput.fill(password);
    enterConfirmPassword = (confirmPassword: string) => this.confirmPasswordInput.fill(confirmPassword);
    selectSubscribeOption = (option: string) => this.subscribeBtn(option).click();
    checkPrivacyPolicy = () => this.privacyPolicyCheckbox.click();
    clickOnPrivacyPolicyLink = () => this.privacyPolictLink.click();
    clickContinueBtn = () => this.continueBtn.click();
}