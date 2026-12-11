
import {test,expect} from '@playwright/test'
import { pageLogin } from '../pages/pageLogin'

// first we will understand with the hardcoded value 
const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let errorMessage = 'Incorrect email or password. '
let InvalidPassword = 'dsfjabfab'

// apply hooks concepts 
let lp
test.beforeEach(async ({page}) =>{
     lp = new pageLogin(page) // created the object of the class 
    await lp.navigateToUrl(url)
})

test('Valid login',async() =>{
await lp.loginIntoApplication(email,password)
await expect(lp.loginPageValidate).toBeVisible()
})

test('InValid login',async() =>{
await lp.loginIntoApplication(email,InvalidPassword)
await expect(lp.errorMessage).toBeVisible()
})
