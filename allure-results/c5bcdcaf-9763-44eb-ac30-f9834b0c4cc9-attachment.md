# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: product.spec.js >> Login and add product to cart
- Location: tests\product.spec.js:5:1

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  locator('#logInModal')
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" locator('#logInModal') with timeout 5000ms
  - waiting for locator('#logInModal')
    14 × locator resolved to <div tabindex="-1" role="dialog" id="logInModal" class="modal fade show" aria-labelledby="logInModalLabel">…</div>
       - unexpected value "visible"

```

```yaml
- dialog "Log in":
  - document
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | export class Loginpage1
  3  | {
  4  |     constructor(page)
  5  |     {
  6  |         this.page=page
  7  |         this.login=page.locator('#login2')
  8  |         this.username=page.locator("#loginusername")
  9  |         this.password=page.locator("#loginpassword")
  10 |         this.loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
  11 |         this.loginmodal = page.locator('#logInModal')
  12 |         this.phone=page.locator('//a[text()="Phones"]')
  13 |         this.samsung=page.locator('//a[text()="Samsung galaxy s6"]')
  14 |         this.product=page.locator('//a[contains(.,"vaio i7")]')
  15 |         this.monitors=page.locator('//a[text()="Monitors"]')
  16 |         this.apple=page.locator('//a[text()="Apple monitor 24"]')
  17 |         this.addtocartbutton=page.locator('.btn.btn-success.btn-lg')
  18 |         this.cart=page.locator('//a[text()="Cart"]')
  19 |         this.placeorder=page.locator('//button[text()="Place Order"]')
  20 |         this.name=page.locator('#name')
  21 |         this.country=page.locator('#country')
  22 |         this.city=page.locator('#city')
  23 |         this.card=page.locator('#card')
  24 |         this.month=page.locator('#month')
  25 |         this.year=page.locator('#year')
  26 |         this.purchase=page.locator('//button[text()="Purchase"]')
  27 |     }
  28 | 
  29 |     async navigatetoURL()
  30 |     {
  31 |        await this.page.goto('https://www.demoblaze.com')
  32 |     }
  33 | 
  34 |     async logindata(usernamevalue, passwordvalue)
  35 | {
  36 |     await this.login.click()
  37 |     await this.username.fill(usernamevalue)
  38 |     await this.password.fill(passwordvalue)
  39 |     await this.loginbutton.click()
> 40 |     await expect(this.loginmodal).toBeHidden()
     |                                   ^ Error: expect(locator).toBeHidden() failed
  41 | }
  42 | async selectPhones()
  43 | {
  44 |     await this.phone.click()
  45 |     await this.samsung.click()
  46 | }
  47 | async selectMonitors()
  48 | {
  49 |     await this.monitors.click()
  50 |     await this.apple.click()
  51 | }
  52 | async selectProduct()
  53 | {
  54 |     await this.product.waitFor({ state: 'visible' })
  55 |     await this.product.click()
  56 | }
  57 | async addtocart(message2)
  58 | {
  59 |     this.page.once('dialog', async dialog => {
  60 |         expect(dialog.message()).toBe(message2)
  61 |         await dialog.accept()
  62 |     })
  63 |     await this.addtocartbutton.click()
  64 | }
  65 | async purchaseProduct(name1, country1, city1, card1, month1, year1)
  66 | {
  67 |     await this.cart.click()
  68 |     await this.placeorder.click()
  69 | 
  70 |     await this.name.fill(name1)
  71 |     await this.country.fill(country1)
  72 |     await this.city.fill(city1)
  73 |     await this.card.fill(card1)
  74 |     await this.month.fill(month1)
  75 |     await this.year.fill(year1)
  76 | 
  77 |     await this.purchase.click()
  78 | }}
```