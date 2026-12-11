
import {test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import { dashboardPage } from '../pages/dashboardPage'
import { ExcelUtils } from '../utils/excelUtils'
import path from 'node:path'

// take the filepath(where is my excel present) and sheetname(which sheet to be read)

const filepath = path.join(__dirname,'../testdata/login.xlsx')
const sheetname = "LoginData"
// if a method is written with keyword as static 
// then it can be accessed using classname.methodname without creating any object of the class
let datas :any
try{
     datas = ExcelUtils.getExcelData(filepath,sheetname)
}catch(e){
    console.log(e);
}

let lp:loginPage
let dp:dashboardPage

test.beforeEach(async({page}) =>{

    lp = new loginPage(page)
    dp = new dashboardPage(page)
  
})
// we need to apply for of loop since excel has more than one sets of data 
for(let product of datas){


     test(`Add an item to cart ${product.productName}`, async({page}) =>{
            await lp.navigateToUrl(product.url)
            await lp.loginIntoApplication(product.username, product.password)
            await dp.searchProduct(product.productName,' Add To Cart')
            await expect(dp.addToCartMessage).toBeVisible()
            await dp.navigateToCart()
        })
}