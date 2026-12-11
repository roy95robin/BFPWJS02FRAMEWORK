# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: dashboardPageUsingJson.spec.ts >> Add an item to cart ADIDAS ORIGINAL
- Location: tests\dashboardPageUsingJson.spec.ts:23:5

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#login')
    - locator resolved to <input id="login" name="login" type="submit" value="Login" _ngcontent-rtx-c31="" class="btn btn-block login-btn"/>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - generic [ref=e5]:
      - generic: Ecom
      - generic [ref=e9]:
        - link " dummywebsite@rahulshettyacademy.com" [ref=e11] [cursor=pointer]:
          - /url: emailto:dummywebsite@rahulshettyacademy.com
          - generic [ref=e12]: 
          - text: dummywebsite@rahulshettyacademy.com
        - generic [ref=e13]:
          - link "" [ref=e14] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e16] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e18] [cursor=pointer]:
            - /url: "#"
          - link "" [ref=e20] [cursor=pointer]:
            - /url: "#"
  - generic [ref=e22]:
    - generic [ref=e23]:
      - heading "We Make Your Shopping Simple" [level=3]
      - heading [level=1] [ref=e24]:
        - text: Practice Website for
        - emphasis [ref=e25]: Rahul Shetty Academy
        - text: Students
      - link "Register" [ref=e26] [cursor=pointer]:
        - /url: "#/auth/register"
    - generic [ref=e28]:
      - paragraph [ref=e29]:
        - generic [ref=e30]: Register to sign in with your personal account
      - generic [ref=e31]:
        - heading "Log in" [level=1] [ref=e32]
        - generic [ref=e33]:
          - generic [ref=e34]:
            - generic [ref=e35]: Email
            - textbox "email@example.com" [ref=e36]: jegow99556@flosek.com
          - generic [ref=e37]:
            - generic [ref=e38]: Password
            - textbox "enter your passsword" [active] [ref=e39]: Test@123
          - button "Login" [ref=e40] [cursor=pointer]
        - link "Forgot password?" [ref=e41] [cursor=pointer]:
          - /url: "#/auth/password-new"
        - paragraph [ref=e42] [cursor=pointer]: Don't have an account? Register here
  - generic [ref=e43]:
    - heading "Why People Choose Us?" [level=1] [ref=e46]
    - generic [ref=e47]:
      - generic [ref=e48]:
        - generic [ref=e49]: 
        - generic [ref=e51]:
          - heading "3546540" [level=1]
          - paragraph [ref=e52]: Successfull Orders
      - generic [ref=e53]:
        - generic [ref=e54]: 
        - generic [ref=e56]:
          - heading "37653" [level=1]
          - paragraph [ref=e57]: Customers
      - generic [ref=e58]:
        - generic [ref=e59]: 
        - generic [ref=e61]:
          - heading "3243" [level=1]
          - paragraph [ref=e62]: Sellers
    - generic [ref=e63]:
      - generic [ref=e64]:
        - generic [ref=e65]: 
        - generic [ref=e67]:
          - heading "4500+" [level=1]
          - paragraph [ref=e68]: Daily Orders
      - generic [ref=e69]:
        - generic [ref=e70]: 
        - generic [ref=e72]:
          - heading "500+" [level=1]
          - paragraph [ref=e73]: Daily New Customer Joining
```

# Test source

```ts
  1  | 
  2  | // Locators and action must be written here 
  3  | 
  4  | import { Locator, Page } from "@playwright/test";
  5  | 
  6  | export class loginPage {
  7  | // class >> properties >> constructor(parametarized) >> methods
  8  | // properties are email, password and button 
  9  | // page  properties will be comman on all the pages
  10 | 
  11 | page:Page // this is the comman properties that is present on all the page
  12 | email : Locator
  13 | password: Locator
  14 | loginButton : Locator
  15 | loginPageValidate: Locator
  16 | errorMessage: Locator
  17 | 
  18 |     constructor (page:Page){ // constructor in playwright framework will always be the parametarized.
  19 |         // locator of all the properties need to be written inside the constructor
  20 |         this.page = page
  21 |         this.email = this.page.locator('#userEmail')
  22 |         this.password = this.page.locator('#userPassword')
  23 |         this.loginButton = this.page.locator('#login')
  24 |         this.loginPageValidate = this.page.locator('.fa-sign-out')
  25 |         this.errorMessage = this.page.locator('#toast-container')
  26 | 
  27 |     }
  28 | 
  29 |     // methods/actions
  30 |     async navigateToUrl(url:string){
  31 |         await this.page.goto(url)
  32 |     }
  33 |     async loginIntoApplication(username:string, password:string){
  34 |         await this.email.fill(username)
  35 |         await this.password.fill(password)
> 36 |         await this.loginButton.click()
     |                                ^ Error: locator.click: Test timeout of 30000ms exceeded.
  37 |     }
  38 | }
  39 | /*
  40 | 
  41 | async username (username:string){
  42 |     await this.email.fill(username)
  43 | }
  44 | async password (password:string){
  45 |     await this.password.fill(password)
  46 | }
  47 | async loginButton (){
  48 |     await this.loginButton.click()
  49 | }
  50 | 
  51 | 
  52 | */
```