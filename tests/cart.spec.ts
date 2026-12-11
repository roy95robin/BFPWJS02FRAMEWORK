import { expect, test } from '@playwright/test'
import { cartPage } from '../pages/cartPage'
import { dashboardPage } from '../pages/dashboardPage'
import { loginPage } from '../pages/loginPage'
import loginData from '../testdata/login.json'
import products from '../testdata/product.json'

const productName = products[0].productName

test('cart displays the selected product and allows checkout', async ({ page }) => {
    const login = new loginPage(page)
    const dashboard = new dashboardPage(page)
    const cart = new cartPage(page)

    await login.navigateToUrl(loginData.url)
    await login.loginIntoApplication(loginData.email, loginData.password)
    await expect(login.loginPageValidate).toBeVisible()
    await dashboard.searchProduct(productName, ' Add To Cart')
    await dashboard.navigateToCart()

    await expect(cart.itemByName(productName)).toBeVisible()
    await expect(cart.checkoutButton).toBeEnabled()
})
