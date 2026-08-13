import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  // Locator strategy: getByRole (accessibility tree)
  readonly completeHeader: Locator;

  // Locator strategy: getByTestId (data-test attribute)
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.completeHeader = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.completeText = page.getByTestId('complete-text');
    this.backHomeButton = page.getByTestId('back-to-products');
  }
}
