import {expect} from '@playwright/test'
export class Loginpage
{
    constructor(page)
    {
        this.page=page
        this.login=page.locator('#login2')
        this.username=page.locator("#loginusername")
        this.password=page.locator("#loginpassword")
        this.loginbutton=page.locator('#logInModal button:has-text("Log in")')
        this.welcome=page.locator('#nameofuser')
        this.message=''

    }

    async navigatetoURL()
    {
       await this.page.goto('https://www.demoblaze.com')
    }

    async logindata(usernamevalue,passwordvalue,message1)
{
    await this.login.click()
    await this.username.fill(usernamevalue)
    await this.password.fill(passwordvalue)

    if (message1) {
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.loginbutton.click()
        const dialog = await dialogPromise
        this.message = dialog.message()
        await dialog.accept()
    } else {
        await this.loginbutton.click()
    }
}
    async assertionfunction(usernamevalue)
    {
        await expect(this.welcome).toHaveText('Welcome ' + usernamevalue)
        await expect(this.page).toHaveURL('https://www.demoblaze.com')
    }
    async assertionfunction2(message)
    {
        expect(this.message).toBe('User does not exist.')
    }
    async assertionfunction3(message)
    {
        expect(this.message).toBe('Wrong password.')
    }
    async assertionfunction4(message)
    {
     expect(this.message).toBe('User does not exist.')
    }
   
}
