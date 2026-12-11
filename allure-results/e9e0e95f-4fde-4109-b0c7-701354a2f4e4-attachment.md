# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartPayment.spec.ts >> proceed from cart to payment and place an order
- Location: tests\cartPayment.spec.ts:12:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/thankyou for the order/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/thankyou for the order/i) with timeout 5000ms
  - waiting for getByText(/thankyou for the order/i)

```

```yaml
- navigation:
  - link "Automation Automation Practice":
    - /url: ""
    - heading "Automation" [level=3]
    - paragraph: Automation Practice
  - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
    - /url: https://rahulshettyacademy.com/hyd-qa-summit
  - list:
    - listitem:
      - button " HOME"
    - listitem
    - listitem:
      - button " ORDERS"
    - listitem:
      - button " Cart 1"
    - listitem:
      - button "Sign Out"
- text: "ADIDAS ORIGINAL $ 11500 Quantity: 1"
- list:
  - listitem: Apple phone
- text: Payment Method Credit Card Paypal SEPA Invoice Personal Information Credit Card Number
- textbox: 4542 9931 9292 2293
- text: Expiry Date
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12" [selected]
- combobox:
  - option "01"
  - option "02"
  - option "03"
  - option "04"
  - option "05"
  - option "06"
  - option "07"
  - option "08"
  - option "09"
  - option "10"
  - option "11"
  - option "12"
  - option "13"
  - option "14"
  - option "15"
  - option "16"
  - option "17"
  - option "18"
  - option "19"
  - option "20"
  - option "21"
  - option "22"
  - option "23"
  - option "24"
  - option "25"
  - option "26"
  - option "27"
  - option "28"
  - option "29"
  - option "30" [selected]
  - option "31"
- text: CVV Code ?
- textbox: "123"
- text: Name on Card
- textbox: Test User
- text: Apply Coupon
- textbox
- button "Apply Coupon"
- text: Shipping Information jegow99556@flosek.com
- textbox: jegow99556@flosek.com
- textbox "Select Country": India
- text: Place Order
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test'
  2  | import { cartPage } from '../pages/cartPage'
  3  | import { dashboardPage } from '../pages/dashboardPage'
  4  | import { loginPage } from '../pages/loginPage'
  5  | import { paymentPage } from '../pages/paymentPage'
  6  | import loginData from '../testdata/login.json'
  7  | import paymentData from '../testdata/payment.json'
  8  | import products from '../testdata/product.json'
  9  | 
  10 | const productName = products[0].productName
  11 | 
  12 | test('proceed from cart to payment and place an order', async ({ page }) => {
  13 |     const login = new loginPage(page)
  14 |     const dashboard = new dashboardPage(page)
  15 |     const cart = new cartPage(page)
  16 |     const payment = new paymentPage(page)
  17 | 
  18 |     await login.navigateToUrl(loginData.url)
  19 |     await login.loginIntoApplication(loginData.email, loginData.password)
  20 |     await expect(login.loginPageValidate).toBeVisible()
  21 | 
  22 |     await dashboard.searchProduct(productName, ' Add To Cart')
  23 |     await dashboard.navigateToCart()
  24 |     await expect(cart.itemByName(productName)).toBeVisible()
  25 | 
  26 |     await cart.proceedToPayment()
  27 |     await expect(page).toHaveURL(/dashboard\/order/)
  28 |     await payment.enterPaymentDetails(paymentData)
  29 |     await payment.placeOrder()
  30 | 
> 31 |     await expect(page.getByText(/thankyou for the order/i)).toBeVisible()
     |                                                             ^ Error: expect(locator).toBeVisible() failed
  32 | })
  33 | 
```