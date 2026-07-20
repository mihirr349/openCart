import { Locator, Page } from "@playwright/test";

export class SearchPagePOM {
    readonly searchTitle: Locator;
    readonly noProductFoundMessage: Locator;
    readonly listOfSearchProducts: Locator;

    // Locators
    constructor(private page: Page) {
        this.searchTitle = page.locator(`//div[@id = 'content']/h1`);
        this.noProductFoundMessage = page.locator(`//input[@id = 'button-search']/following-sibling::p`);
        this.listOfSearchProducts = page.locator(`//div[@class = 'caption']//a`);
    }

    // Action Methods
    getSearchTitle = () => this.searchTitle;

    getNoProductFoundMessage = () => this.noProductFoundMessage;

    getListOfSearchProducts = () => this.listOfSearchProducts;
}