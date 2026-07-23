import { Locator, Page } from "@playwright/test";

export class RegisterPagePOM {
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

    // Locators
    constructor(private page: Page) {
        this.registerAccountTitle = page.getByText('Register Account');
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
        this.emailInput = page.getByRole('textbox', { name: 'E-Mail' });
        this.telephoneInput = page.getByRole('textbox', { name: 'Telephone' });
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.confirmPasswordInput = page.getByRole('textbox', { name: 'Password Confirm' });
        this.privacyPolicyCheckbox = page.locator(`//input[@name = 'agree']`);
        this.privacyPolictLink = page.getByText('Privacy Policy');
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
    }

    // Dynamic Locators
    readonly subscribeBtn = (option: string) => this.page.getByRole('radio', { name: option });

    // Action Methods
    enterFirstName = (firstName: string) => this.firstNameInput.fill(firstName);
    enterLastName = (lastName: string) => this.lastNameInput.fill(lastName);
    enterEmail = (email: string) => this.emailInput.fill(email);
    enterTelephone = (telephone: string) => this.telephoneInput.fill(telephone);
    enterPassword = (password: string) => this.passwordInput.fill(password);
    enterConfirmPassword = (confirmPassword: string) => this.confirmPasswordInput.fill(confirmPassword);
    selectSubscribeOption = (option: string) => this.subscribeBtn(option).click();
    checkPrivacyPolicy = () => this.privacyPolicyCheckbox.check();
    clickOnPrivacyPolicyLink = () => this.privacyPolictLink.click();
    clickContinueBtn = () => this.continueBtn.click();
}