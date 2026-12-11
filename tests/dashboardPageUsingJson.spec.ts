
import {test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import { dashboardPage } from '../pages/dashboardPage'
import data from '../testdata/login.json'
import product from '../testdata/product.json'

let lp:loginPage
let dp:dashboardPage

test.beforeEach(async({page}) =>{

    lp = new loginPage(page)
    dp = new dashboardPage(page)
    await lp.navigateToUrl(data.url)
    await lp.loginIntoApplication(data.email,data.password)
    await expect(lp.loginPageValidate).toBeVisible()

})

for(let p of product){

    test(`Add an item to cart ${p.productName}`, async({page}) =>{
        await dp.searchProduct(p.productName,' Add To Cart')
        await expect(dp.addToCartMessage).toBeVisible()
        await dp.navigateToCart()

    })
      test(`View Product ${p.productName}`, async({page}) =>{
        await dp.searchProduct(p.productName,' View')
        await expect(dp.viewPageProductName).toHaveText(p.productName)
    })
}
