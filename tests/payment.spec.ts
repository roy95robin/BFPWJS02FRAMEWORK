import { expect, test } from '@playwright/test'
import { cartPage } from '../pages/cartPage'
import { dashboardPage } from '../pages/dashboardPage'
import { loginPage } from '../pages/loginPage'
import { paymentPage } from '../pages/paymentPage'
import loginData from '../testdata/login.json'
import paymentData from '../testdata/payment.json'
import products from '../testdata/product.json'

const productName = products[0].productName

test('payment page accepts the test payment details', async ({ page }) => {
    const login = new loginPage(page)
    const dashboard = new dashboardPage(page)
    const cart = new cartPage(page)
    const payment = new paymentPage(page)

    await login.navigateToUrl(loginData.url)
    await login.loginIntoApplication(loginData.email, loginData.password)
    await expect(login.loginPageValidate).toBeVisible()
    await dashboard.searchProduct(productName, ' Add To Cart')
    await dashboard.navigateToCart()
    await expect(cart.itemByName(productName)).toBeVisible()

    await cart.proceedToPayment()
    await expect(page).toHaveURL(/dashboard\/order/)
    await payment.enterPaymentDetails(paymentData)

    await expect(payment.cardNumber).toHaveValue(paymentData.cardNumber)
    await expect(payment.country).toHaveValue(paymentData.country)
})
