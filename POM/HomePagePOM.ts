import { Locator, Page } from "@playwright/test";

export class HomePagePOM {
    /* ===================== Locators ===================== */
    readonly searchInput: Locator;
    readonly searchBtn: Locator;
    readonly currencyLogo: Locator;
    readonly currencyDropdown: Locator;
    readonly myAccountDropdown: Locator;
    readonly registerLink: Locator;
    readonly loginLink: Locator;
    readonly wishListLink: Locator;
    readonly shoppingCartLink: Locator;
    readonly checkoutLink: Locator;
    readonly logoutLink: Locator;
    readonly miniCartBtn: Locator;

    /* ===================== mini cart ===================== */
    readonly subTotalPrice: Locator;
    readonly ecoTaxPrice: Locator;
    readonly vatPrice: Locator;
    readonly totalPrice: Locator;
    readonly viewCartBtn: Locator;
    readonly checkoutBtn: Locator;

    /* ===================== Constructor ===================== */
    constructor(private page: Page) {
        this.searchInput = page.getByRole('textbox', { name: 'Search' });
        this.searchBtn = page.locator(`//div[@id = 'search']//button`);
        this.currencyLogo = page.locator(`//button[@data-toggle = 'dropdown']/strong`);
        this.currencyDropdown = page.locator(`//div[@class = 'btn-group']/button`)
        this.myAccountDropdown = page.locator(`//a[@title = 'My Account']`);
        this.registerLink = page.getByRole('link', { name: 'Register' });
        this.loginLink = page.getByRole('link', { name: 'Login' });
        this.wishListLink = page.locator(`//a[@id = 'wishlist-total']`);
        this.shoppingCartLink = page.getByRole('link', { name: 'Shopping Cart' });
        this.checkoutLink = page.getByRole('link', { name: 'Checkout' });
        this.logoutLink = page.locator('#top-links').getByRole('link', { name: 'Logout' });
        this.miniCartBtn = page.locator(`//div[@id = 'cart']/button`);

        /* ===================== mini cart Locators ===================== */
        this.subTotalPrice = page.locator(`//strong[text() = 'Sub-Total']/parent::td/following-sibling::td`);
        this.ecoTaxPrice = page.locator(`//strong[text() = 'Eco Tax (-2.00)']/parent::td/following-sibling::td`);
        this.vatPrice = page.locator(`//strong[text() = 'VAT (20%)']/parent::td/following-sibling::td`);
        this.totalPrice = page.locator(`//strong[text() = 'VAT (20%)']/parent::td/following-sibling::td`);
        this.viewCartBtn = page.locator(`//i[contains(@class, 'fa-shopping-cart')]/parent::strong`);
        this.checkoutBtn = page.locator(`//i[contains(@class, 'fa-share')]/parent::strong`);
    }

    /* ===================== Dynamic Locators ===================== */
    readonly currencyOption = (currency: string) => this.page.locator(`//button[contains(text(), '${currency}')]`);
    readonly addToCartBtn = (product: string) => this.page.locator(`//a[contains(text(), '${product}')]/ancestor::div[@class = 'caption']/following-sibling::div//button[contains(@onclick, 'cart.add')]`);
    readonly miniCartItems = (productName: string) => this.page.locator(`//div[@id='cart']//table//a[contains(text(), '${productName}')]`);

    /* ===================== Action Methods ===================== */
    enterProductIntoSearchbar = (product: string) => this.searchInput.fill(product);

    clickOnSearchProductBtn = () => this.searchBtn.click();

    selectCurrency = async (currency: string) => {
        await this.currencyDropdown.click();
        await this.currencyOption(currency).click();
    }

    clickOnRegisterLink = async () => {
        await this.myAccountDropdown.click();
        await this.registerLink.click();
    }

    clickOnLoginLink = async () => {
        await this.myAccountDropdown.click();
        await this.loginLink.click();
    }

    clickOnLogoutLink = async () => {
        await this.myAccountDropdown.click();
        await this.logoutLink.click();
    }

    getCurrencyLogo = () => this.currencyLogo.textContent();

    clickOnMiniCartBtn = () => this.miniCartBtn.click();

    clickOnShoppingCartLink = () => this.shoppingCartLink.click();

    clickOnAddToCartBtn = (product: string) => this.addToCartBtn(product).click();

    /* ===================== Mini Cart Methods ===================== */
    getItemsFromMiniCart = async (productName: string) => await this.miniCartItems(productName).all();

    getSubTotalPrice = () => this.subTotalPrice.innerText();
    getEcoTaxPrice = () => this.ecoTaxPrice.innerText();
    getVatPrice = () => this.vatPrice.innerText();
    getTotalPrice = () => this.totalPrice.innerText();

    clickOnViewCartBtn = () => this.viewCartBtn.click();
    clickOnCheckoutBtn = () => this.checkoutBtn.click();
}