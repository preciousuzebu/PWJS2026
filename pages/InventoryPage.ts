import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  // Locator strategy: getByTestId (data-test attribute)
  readonly inventoryList: Locator;
  readonly sortDropdown: Locator;
  readonly activeSortOption: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  // Locator strategy: CSS class selector
  readonly inventoryItems: Locator;

  constructor(page: Page) {
    super(page);
    this.inventoryList = page.getByTestId('inventory-list');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.activeSortOption = page.getByTestId('active-option');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemPrices = page.getByTestId('inventory-item-price');
    this.inventoryItems = page.locator('.inventory_item');
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  private toSlug(productName: string): string {
    return productName.toLowerCase().split(' ').join('-');
  }

  async addToCart(productName: string): Promise<void> {
    await this.page.getByTestId(`add-to-cart-${this.toSlug(productName)}`).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.page.getByTestId(`remove-${this.toSlug(productName)}`).click();
  }

  async sortBy(option: SortOption): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getItemNamesInOrder(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async getItemPricesInOrder(): Promise<number[]> {
    const rawPrices = await this.itemPrices.allTextContents();
    return rawPrices.map((price) => Number(price.replace('$', '')));
  }
}
