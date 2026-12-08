import {expect} from '@playwright/test'
export class Signup
{
    constructor(page)
        {
            this.page=page
            this.signup=page.locator('#signin2')
            this.username=page.locator('#sign-username')
            this.password=page.locator('#sign-password')
            this.signup1=page.locator('//button[text()="Sign up"]')//for signup
            this.signupclose=page.locator('#signInModal button.btn-secondary[data-dismiss="modal"]');
        }

    async navigatetourl()
    {
       await this.page.goto('https://www.demoblaze.com')
    }

    async logindata(usernamevalue, passwordvalue)
{
    await this.signup.click()
    await this.username.fill(usernamevalue)
    await this.password.fill(passwordvalue)

    this.page.once('dialog', async dialog => {
        this.message = dialog.message()
        expect(dialog.message()).toBe('Sign up successful.')
        await dialog.accept()
    })

    await this.signup1.click()
}

async dataclose(usernamevalue, passwordvalue)
{
    await this.signup.click()
    await this.username.fill(usernamevalue);
    await this.password.fill(passwordvalue)
    await this.signupclose.click()
}


async assertionfunction()
    {
      await expect(this.page).toHaveURL('https://www.demoblaze.com/')
       
}


    


}

