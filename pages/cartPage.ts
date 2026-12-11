import { Locator, Page } from '@playwright/test'

export class cartPage {
     page: Page
     cartItems: Locator
     checkoutButton: Locator

    constructor(page: Page) {
        this.page = page
        this.cartItems = this.page.locator('.infoWrap')
        this.checkoutButton = this.page.getByRole('button', { name: /Checkout/ })
    }

    itemByName(productName: string): Locator {
        return this.cartItems.filter({
            has: this.page.getByRole('heading', { name: productName, exact: true })
        })
    }

    async proceedToPayment() {
        await this.checkoutButton.click()
    }
}
