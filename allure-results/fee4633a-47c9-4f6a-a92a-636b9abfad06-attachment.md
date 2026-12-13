# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> login with invalid username and invalidpassword
- Location: tests\login.spec.js:31:6

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | export class Loginpage
  3  | {
  4  |     constructor(page)
  5  |     {
  6  |         this.page=page
  7  |         this.login=page.locator('#login2')
  8  |         this.username=page.locator("#loginusername")
  9  |         this.password=page.locator("#loginpassword")
  10 |         this.loginbutton=page.locator('#logInModal button:has-text("Log in")')
  11 |         this.welcome=page.locator('#nameofuser')
  12 | 
  13 |     }
  14 | 
  15 |     async navigatetoURL()
  16 |     {
  17 |        await this.page.goto('https://www.demoblaze.com')
  18 |     }
  19 | 
  20 |     async logindata(usernamevalue,passwordvalue,message1)
  21 |     {
  22 |         await this.login.click()
> 23 |         await this.username.fill(usernamevalue)
     |                             ^ Error: locator.fill: Target page, context or browser has been closed
  24 |         await this.password.fill(passwordvalue)
  25 |          this.page.on('dialog', async dialog => {
  26 |         this.message=dialog.message()
  27 |        expect(dialog.message()).toBe(message1)
  28 |         await dialog.accept()
  29 |          })
  30 |         await this.loginbutton.click()
  31 |        
  32 | 
  33 |     }
  34 |     async assertionfunction(usernamevalue)
  35 |     {
  36 |         await expect(this.welcome).toHaveText('Welcome ' + usernamevalue)
  37 |         await expect(this.page).toHaveURL('https://www.demoblaze.com')
  38 |     }
  39 |     async assertionfunction2(message)
  40 |     {
  41 |         expect(this.message).toBe('User does not exist.')
  42 |     }
  43 |     async assertionfunction3(message)
  44 |     {
  45 |         expect(this.message).toBe('Wrong password.')
  46 |     }
  47 |     async assertionfunction4(message)
  48 |     {
  49 |      expect(this.message).toBe('User does not exist.')
  50 |     }
  51 |    
  52 | }
  53 | 
```