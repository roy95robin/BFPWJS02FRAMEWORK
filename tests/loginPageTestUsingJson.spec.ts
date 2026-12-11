
import {test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import data from '../testdata/login.json'

let lp:loginPage
test.beforeEach(async ({page}) =>{
     lp = new loginPage(page) 
    await lp.navigateToUrl(data.url)
})

test('Valid login',async() =>{
await lp.loginIntoApplication(data.email,data.password)
await expect(lp.loginPageValidate).toBeVisible()
})

test('InValid login',async() =>{
await lp.loginIntoApplication(data.email,data.InvalidPassword)
await expect(lp.errorMessage).toBeVisible()
})