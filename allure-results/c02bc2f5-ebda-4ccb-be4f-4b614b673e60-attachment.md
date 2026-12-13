# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> login with valid username and password
- Location: tests\login.spec.js:4:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#nameofuser')
Expected: "Welcome undefined"
Received: "Welcome merintest19023"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('#nameofuser') with timeout 5000ms
  - waiting for locator('#nameofuser')
    14 × locator resolved to <a href="#" id="nameofuser" class="nav-link">Welcome merintest19023</a>
       - unexpected value "Welcome merintest19023"

```

```yaml
- link "Welcome merintest19023":
  - /url: "#"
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
  23 |         await this.username.fill(usernamevalue)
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
> 36 |         await expect(this.welcome).toHaveText('Welcome ' + usernamevalue)
     |                                    ^ Error: expect(locator).toHaveText(expected) failed
  37 |         await expect(this.page).toHaveURL('https://www.demoblaze.com')
  38 |     }
  39 |    
  40 | }
  41 | 
```