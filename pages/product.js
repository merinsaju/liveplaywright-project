import {expect} from '@playwright/test'
export class Loginpage1
{
    constructor(page)
    {
        this.page=page
        this.login=page.locator('#login2')
        this.username=page.locator("#loginusername")
        this.password=page.locator("#loginpassword")
        this.loginbutton=page.locator('//button[@onclick="logIn()"]')
        this.welcome=page.locator('#nameofuser')
        this.phone=page.locator('//a[text()="Phones"]')
        this.samsung=page.locator('//a[text()="Samsung galaxy s6"]')
        this.product=page.locator('//a[contains(.,"vaio i7")]')
        this.monitors=page.locator('//a[text()="Monitors"]')
        this.apple=page.locator('//a[text()="Apple monitor 24"]')
        this.addtocartbutton=page.locator('.btn.btn-success.btn-lg')
        this.cart=page.locator('//a[text()="Cart"]')
        this.placeorder=page.locator('//button[text()="Place Order"]')
        this.name=page.locator('#name')
        this.country=page.locator('#country')
        this.city=page.locator('#city')
        this.card=page.locator('#card')
        this.month=page.locator('#month')
        this.year=page.locator('#year')
        this.purchase=page.locator('//button[text()="Purchase"]')
        this.message=''
    }

    async navigatetoURL()
    {
       await this.page.goto('https://www.demoblaze.com')
    }

    async logindata(usernamevalue, passwordvalue)
{
    await this.login.click()
    await this.username.fill(usernamevalue)
    await this.password.fill(passwordvalue)
    await this.loginbutton.click()
    
}
async selectProduct()
{

    await this.product.click()
}
async selectPhones()
{
    await this.phone.click()
    await this.samsung.click()
}
async selectMonitors()
{
    await this.monitors.click()
    await this.apple.click()
}

async addtocart()
{
    const dialogPromise = this.page.waitForEvent('dialog')
    await this.addtocartbutton.click()
    const dialog = await dialogPromise
    this.message = dialog.message()
    await dialog.accept()
}
async assertionfunction(message2)
{
    expect(this.message).toBe(message2)
}
async purchaseProduct(name1, country1, city1, card1, month1, year1)
{
    await this.cart.click()
    await this.placeorder.click()

    await this.name.fill(name1)
    await this.country.fill(country1)
    await this.city.fill(city1)
    await this.card.fill(card1)
    await this.month.fill(month1)
    await this.year.fill(year1)

    await this.purchase.click()
}}