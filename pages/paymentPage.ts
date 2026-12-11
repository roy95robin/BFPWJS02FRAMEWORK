import { Locator, Page } from '@playwright/test'

export class paymentPage {
    page: Page
    cardNumber: Locator
    expiryDate: Locator
    cvv: Locator
    nameOnCard: Locator
    country: Locator
    countryOptions: Locator
    placeOrderButton: Locator

    constructor(page: Page) {
        this.page = page
        this.cardNumber = this.field('Credit Card Number').locator('input')
        this.expiryDate = this.field('Expiry Date').locator('select')
        this.cvv = this.field('CVV Code').locator('input')
        this.nameOnCard = this.field('Name on Card').locator('input')
        this.country = this.page.getByPlaceholder('Select Country')
        this.countryOptions = this.page.locator('.ta-item')
        this.placeOrderButton = this.page.locator('.action__submit')
    }

    private field(title: string): Locator {
        return this.page.locator('.field').filter({ hasText: title })
    }

    async enterPaymentDetails(details: {
        cardNumber: string
        expiryMonth: string
        expiryYear: string
        cvv: string
        nameOnCard: string
        country: string
    }) {
        await this.cardNumber.fill(details.cardNumber)
        await this.expiryDate.nth(0).selectOption(details.expiryMonth)
        await this.expiryDate.nth(1).selectOption(details.expiryYear)
        await this.cvv.fill(details.cvv)
        await this.nameOnCard.fill(details.nameOnCard)
        await this.country.fill('')
        await this.country.pressSequentially(details.country)
        await this.countryOptions.filter({
            has: this.page.getByText(details.country, { exact: true })
        }).click()
    }

    async placeOrder() {
        await this.placeOrderButton.click()
    }
}
