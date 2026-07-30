import { Locator, Page } from "@playwright/test";

export class MyAccountPagePOM {
    /* ===================== My Account Locators ===================== */
    readonly myAccountTitle: Locator;
    readonly editYourAccountLink: Locator;
    readonly changePasswordLink: Locator;
    readonly modifyAddressbookLink: Locator;
    readonly modifyWishListLink: Locator;

    /* ===================== My Orders Locators ===================== */
    readonly myOrdersTitle: Locator;
    readonly viewYourOrderLink: Locator;
    readonly downloadLink: Locator;
    readonly yourRewardLink: Locator;
    readonly viewYourReturnRequestLink: Locator;
    readonly yourTransactionLink: Locator;
    readonly recurringPaymentLink: Locator;

    /* ===================== My Affiliate Account Locators ===================== */
    readonly myAffiliateAccountTitle: Locator;
    readonly registerForAffiliateLink: Locator;

    /* ===================== Newsletter Locators ===================== */
    readonly newsletterTitle: Locator;
    readonly subscribeUnsubscribeLink: Locator;


    // Constructor
    constructor(page: Page) {
        this.myAccountTitle = page.getByRole('heading', { name: 'My Account', level: 2 });
        this.editYourAccountLink = page.getByRole('link', { name: 'Edit your account information' });
        this.changePasswordLink = page.getByRole('link', { name: 'Change your password' });
        this.modifyAddressbookLink = page.getByRole('link', { name: 'Modify your address book entries' });
        this.modifyWishListLink = page.getByRole('link', { name: 'Modify your wish list' });

        this.myOrdersTitle = page.getByRole('heading', { name: 'My Orders', level: 2 });
        this.viewYourOrderLink = page.getByRole('link', { name: 'View your order history' });
        this.downloadLink = page.getByRole('link', { name: 'Downloads' });
        this.yourRewardLink = page.getByRole('link', { name: 'Your Reward Points' });
        this.viewYourReturnRequestLink = page.getByRole('link', { name: 'View your return requests' });
        this.yourTransactionLink = page.getByRole('link', { name: 'Your Transactions' });
        this.recurringPaymentLink = page.getByRole('link', { name: 'Recurring payments' });

        this.myAffiliateAccountTitle = page.getByRole('heading', { name: 'My Affiliate Account', level: 2 });
        this.registerForAffiliateLink = page.getByRole('link', { name: 'Register for an affiliate account' });

        this.newsletterTitle = page.getByRole('heading', { name: 'Newsletter', level: 2 });
        this.subscribeUnsubscribeLink = page.getByRole('link', { name: 'Subscribe / unsubscribe to newsletter' });
    }

    /* ===================== Action Methods ===================== */
    clickOnEditYourAccountLink = () => this.editYourAccountLink.click();
    clickOnChangePasswordLink = () => this.changePasswordLink.click();
    clickOnModifyAddressBookLink = () => this.modifyAddressbookLink.click();
    clickOnModifyWishListLink = () => this.modifyWishListLink.click();

    clickOnViewYourOrderLink = () => this.viewYourOrderLink.click();
    clickOnDownloadLink = () => this.downloadLink.click();
    clickOnYourRewardLink = () => this.yourRewardLink.click();
    clickOnViewYourReturnRequestLink = () => this.viewYourReturnRequestLink.click();
    clickOnYourTransactionLink = () => this.yourTransactionLink.click();
    clickOnRecurringPaymentLink = () => this.recurringPaymentLink.click();

    clickOnRegisterForAffiliateLink = () => this.registerForAffiliateLink.click();

    clickOnSubscribeUnsubscribeLink = () => this.subscribeUnsubscribeLink.click();
}