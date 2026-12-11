
import {Locator ,Page} from '@playwright/test'

export class dashboardPage {

page:Page
products :Locator
homePageProductPrice: Locator
viewPageProductPrice:Locator
viewPageProductName:Locator
addToCartMessage: Locator
cartButton :Locator

    constructor(page:Page){

        this.page = page
        this.products = this.page.locator('div.card-body')
        this.homePageProductPrice = this.page.locator('.text-muted')
        this.viewPageProductName = this.page.locator('.rtl-text h2')
        this.viewPageProductPrice = this.page.locator('.rtl-text h3')
        this.addToCartMessage = this.page.locator('#toast-container')
        this.cartButton = this.page.locator('[routerlink="/dashboard/cart"]')
    }

    // write the method for search product and add to cart and view button 
// string literals value type 
    async searchProduct(productName:string , button:' View'|' Add To Cart'){
        await this.products.nth(0).waitFor() // this is optional line 
        const totalCountOfProduct = await this.products.count()
        // iterate through all the product one by one
        for(let i = 0;i <totalCountOfProduct ;i++){
            const product = await this.products.nth(i)
            // capture the text content from each product 
            // we need to use locator chaining method here 
            const productText = await product.locator('b').textContent()

            if(productText?.trim().toLowerCase() === productName.trim().toLowerCase()){
                // find the button and perform the click 
                await product.getByRole('button',{name:button}).click()
                break
            }
        }
    }
        async navigateToCart(){
            await this.cartButton.click()
        }
}