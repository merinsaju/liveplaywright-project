import {test,expect} from '@playwright/test'
import { Loginpage1 } from '../pages/product'
import data from '../util/login.json' with {type:'json'}

test('Login and add product to cart', async ({ page }) => {

    const usernamevalue = data.validlogin.usernamevalue
    const passwordvalue = data.validlogin.passwordvalue
    const message2 = data.validlogin.message3
   const login = new Loginpage1(page)
   await login.navigatetoURL()
    await login.logindata(usernamevalue, passwordvalue)
   await login.selectProduct()
    await login.addtocart()
    await login.assertionfunction(message2)
})

test(' Login and purchase Phones product', async ({ page }) => {

    const usernamevalue = data.validlogin.usernamevalue
    const passwordvalue = data.validlogin.passwordvalue
    const message2 = data.validlogin.message3
    const name1 = data.validlogin.name
    const country1 = data.validlogin.country
    const city1 = data.validlogin.city
    const card1 = data.validlogin.card
    const month1 = data.validlogin.month
    const year1 = data.validlogin.year
    const login = new Loginpage1(page)

    await login.navigatetoURL()
    await login.logindata(usernamevalue, passwordvalue)
    await login.selectPhones()
    await login.addtocart()
     await login.assertionfunction(message2)
    await login.purchaseProduct(name1, country1, city1, card1, month1, year1)
   
})

test('Login and purchase Monitors product', async ({ page }) => {

    const usernamevalue = data.validlogin.usernamevalue
    const passwordvalue = data.validlogin.passwordvalue
    const message2 = data.validlogin.message3
    const name1 = data.validlogin.name
    const country1 = data.validlogin.country
    const city1 = data.validlogin.city
    const card1 = data.validlogin.card
    const month1 = data.validlogin.month
    const year1 = data.validlogin.year

    const login = new Loginpage1(page)

    await login.navigatetoURL()
    await login.logindata(usernamevalue, passwordvalue)
    await login.selectMonitors()
    await login.addtocart()
    await login.purchaseProduct(name1, country1, city1, card1, month1, year1)
     await login.assertionfunction(message2)
})






