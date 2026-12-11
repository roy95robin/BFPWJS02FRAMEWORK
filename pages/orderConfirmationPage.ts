import { Locator, Page } from '@playwright/test'

export class orderConfirmationPage {
    page: Page
    confirmationMessage: Locator

    constructor(page: Page) {
        this.page = page
        this.confirmationMessage = this.page.getByText(/thankyou for the order/i)
    }
}
