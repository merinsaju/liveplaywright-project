import {expect} from '@playwright/test'
export class Loginpage1
{
    constructor(page)
    {
        this.page=page
        this.login=page.locator('#login2')
        this.username=page.locator("#loginusername")
        this.password=page.locator("#loginpassword")
        this.loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
        //this.phone=page.locator('//a[text()="Phones"]')
        //this.samsung=page.locator('//a[text()="Samsung galaxy s6"]')
        //this.product=page.locator('//a[contains(.,"vaio i7")]')
        this.monitors=page.locator('//a[text()="Monitors"]')
        this.apple=page.locator('//a[text()="Apple monitor 24"]')
        this.addtocart=page.locator('.btn.btn-success.btn-lg')
        this.cart=page.locator('//a[text()="Cart"]')
        this.placeorder=page.locator('//button[text()="Place Order"]')
        this.name=page.locator('#name')
        this.country=page.locator('#country')
        this.city=page.locator('#city')
        this.card=page.locator('#card')
        this.month=page.locator('#month')
        this.year=page.locator('#year')
        this.purchase=page.locator('//button[text()="Purchase"]')
    }

    async navigatetoURL()
    {
       await this.page.goto('https://www.demoblaze.com')
    }

    async logindata(usernamevalue,passwordvalue,message3,name,country,city,card,month,year)
    {

    await this.login.click()
    await this.username.fill(usernamevalue)
    await this.password.fill(passwordvalue)
    await this.loginbutton.click()
    await this.monitors.click()
    await this.apple.click()
    this.page.once('dialog', async dialog => {
    expect(dialog.message()).toBe(message3)
    await dialog.accept()
    
})
    await this.addtocart.click()
    await this.cart.click()
    await this.placeorder.click()
    await this.name.click()
    await this.name.fill(name)
    await this.country.fill(country)
    await this.city.fill(city)       
    await this.card.fill(card)
    await this.month.fill(month)
    await this.year.fill(year)
    await this.purchase.click()
       
    }
}