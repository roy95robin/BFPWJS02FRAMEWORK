
import {test, expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import { dashboardPage } from '../pages/dashboardPage'

const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let productName = 'ADIDAS ORIGINAL'

let lp:loginPage
let dp:dashboardPage

test.beforeEach(async({page}) =>{

    lp = new loginPage(page)
    dp = new dashboardPage(page)
    await lp.navigateToUrl(url)
    await lp.loginIntoApplication(email,password)
    await expect(lp.loginPageValidate).toBeVisible()

})

test('add to cart @regression', async() =>{
    await dp.searchProduct(productName, ' Add To Cart')
    await expect(dp.addToCartMessage).toBeVisible()
    await dp.navigateToCart()
})

test('view product',async()=>{
    await dp.searchProduct(productName,' View')
    await expect(dp.viewPageProductName).toHaveText(productName)
})

// npx playwright test --grep "regression"