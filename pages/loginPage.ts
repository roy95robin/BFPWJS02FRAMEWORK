
// Locators and action must be written here 

import { Locator, Page } from "@playwright/test";

export class loginPage {
// class >> properties >> constructor(parametarized) >> methods
// properties are email, password and button 
// page  properties will be comman on all the pages

page:Page // this is the comman properties that is present on all the page
email : Locator
password: Locator
loginButton : Locator
loginPageValidate: Locator
errorMessage: Locator

    constructor (page:Page){ // constructor in playwright framework will always be the parametarized.
        // locator of all the properties need to be written inside the constructor
        this.page = page
        this.email = this.page.locator('#userEmail')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.loginPageValidate = this.page.locator('.fa-sign-out')
        this.errorMessage = this.page.locator('#toast-container')

    }

    // methods/actions
    async navigateToUrl(url:string){
        await this.page.goto(url)
    }
    async loginIntoApplication(username:string, password:string){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }
}
/*

async username (username:string){
    await this.email.fill(username)
}
async password (password:string){
    await this.password.fill(password)
}
async loginButton (){
    await this.loginButton.click()
}


*/