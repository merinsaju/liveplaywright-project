import {expect} from '@playwright/test'
export class Loginpagelogout
{
    constructor(page)
    {
        this.page=page
        this.login=page.locator('#login2')
        this.username=page.locator("#loginusername")
        this.password=page.locator("#loginpassword")
        this.loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
        this.logout=page.locator('#logout2')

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
         this.page.on('dialog', async dialog => {
        this.message=dialog.message()
       expect(dialog.message()).toBe(message1)
        await dialog.accept()
         })
        await this.loginbutton.click()
        await this.logout.click()
       

    }
    async assertionfunction()
    {
        await expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
    }
   
}
