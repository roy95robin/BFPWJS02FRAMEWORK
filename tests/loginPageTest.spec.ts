
/*
    let email = "jegow99556@flosek.com"
let password = 'Test@123'
*/

import {test,expect} from '@playwright/test'
import { loginPage } from '../pages/loginPage'

// first we will understand with the hardcoded value 
const url = 'https://rahulshettyacademy.com/client/#/auth/login'
let email = "jegow99556@flosek.com"
let password = 'Test@123'
let errorMessage = 'Incorrect email or password. '
let InvalidPassword = 'dsfjabfab'

// apply hooks concepts 
let lp:loginPage
test.beforeEach(async ({page}) =>{
     lp = new loginPage(page) // created the object of the class 
    await lp.navigateToUrl(url)
})

test('Valid login',async() =>{
// we need to create the object of the class 
// const lp = new loginPage(page) // created the object of the class 
// await lp.navigateToUrl(url)
await lp.loginIntoApplication(email,password)
await expect(lp.loginPageValidate).toBeVisible()
})

test('InValid login',async() =>{
// we need to create the object of the class 
// const lp = new loginPage(page) // created the object of the class 
// await lp.navigateToUrl(url)
await lp.loginIntoApplication(email,InvalidPassword)
await expect(lp.errorMessage).toBeVisible()
})

// Hooks concept to avoid the repetation of code