import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutOverviewPage extends BasePage {
  // Locator strategy: getByTestId (data-test attribute)
  readonly cartItems: Locator;
  readonly itemNames: Locator;
  readonly paymentInfoValue: Locator;
  readonly shippingInfoValue: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.getByTestId('inventory-item');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.paymentInfoValue = page.getByTestId('payment-info-value');
    this.shippingInfoValue = page.getByTestId('shipping-info-value');
    this.subtotalLabel = page.getByTestId('subtotal-label');
    this.taxLabel = page.getByTestId('tax-label');
    this.totalLabel = page.getByTestId('total-label');
    this.finishButton = page.getByTestId('finish');
    this.cancelButton = page.getByTestId('cancel');
  }

  private parseCurrency(label: string): number {
    const match = label.match(/\$([\d.]+)/);
    if (!match) {
      throw new Error(`No currency value found in label: ${label}`);
    }
    return Number(match[1]);
  }

  async getSubtotal(): Promise<number> {
    return this.parseCurrency(await this.subtotalLabel.innerText());
  }

  async getTax(): Promise<number> {
    return this.parseCurrency(await this.taxLabel.innerText());
  }

  async getTotal(): Promise<number> {
    return this.parseCurrency(await this.totalLabel.innerText());
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
