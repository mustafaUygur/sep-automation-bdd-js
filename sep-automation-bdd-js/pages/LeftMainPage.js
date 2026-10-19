import { BasePage } from "./BasePage.js";

export class LeftMainPage extends BasePage {
  /**
   * @param {import('playwright').Page} page
   */
  constructor(page) {
    super(page);

    this.cydeoImageAtLeftWindow = page
      .locator('img[src="assets/images/logo.svg"]')
      .nth(1);
    this.secureCheckout = page.getByText("Cydeo Secure Checkout", {
      exact: true,
    });
    this.footerElements = page.locator('a[href*="https://cydeo.com/"]');
    this.programName = page.locator(".course-name a");
    this.supportContact = page
      .locator(".right-footer p.footer-text")
      .filter({ visible: true });
  }
}
