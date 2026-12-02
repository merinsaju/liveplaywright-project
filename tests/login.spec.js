import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/login'
import data from '../util/login.json' with {type:'json'}
test('login with valid username and password',async({page})=>{
    //await page.goto(' https://www.demoblaze.com ')
    //const login=page.locator('#login2')
    //await login.click()
   // const username=page.locator("#loginusername")
    //await username.fill("merintest19023")
    //const password=page.locator("#loginpassword")
   // await password.fill("merin120934")
    //const loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
    //await loginbutton.click()
    //await expect(page).toHaveURL('https://www.demoblaze.com')
     const usernamevalue=data.validlogin.usernamevalue
        const passwordvalue=data.validlogin.passwordvalue
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue)
        await login.assertionfunction()
})
test('login with invalid username and validpassword',async({page})=>{
    //await page.goto(' https://www.demoblaze.com ')
    //const login=page.locator('#login2')
    //await login.click()
    //const username=page.locator("#loginusername")
    //await username.fill("test19023")
    //const password=page.locator("#loginpassword")
    //await password.fill("merin120934")
    /*page.on('dialog', async dialog => {
       expect(dialog.message()).toBe('User does not exist.')
        await dialog.accept()
    })*/
   // const loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
    //await loginbutton.click()
     const usernamevalue=data.invalidusername.usernamevalue
        const passwordvalue=data.invalidusername.passwordvalue
        const message=data.invalidusername.message1
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue,message)

})
test('login with valid username and invalidpassword',async({page})=>{
    /*await page.goto(' https://www.demoblaze.com ')
    const login=page.locator('#login2')
    await login.click()
    const username=page.locator("#loginusername")
    await username.fill("merintest19023")
    const password=page.locator("#loginpassword")
    await password.fill("120934")*/
    /*page.on('dialog', async dialog=>{
        expect(dialog.message()).toBe('Wrong password.')
        await dialog.accept()
    })*/
    //const loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
    //await loginbutton.click()
    const usernamevalue=data.invalidpassword.usernamevalue
        const passwordvalue=data.invalidpassword.passwordvalue
        const message=data.invalidpassword.message1
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue,message)
})
test('login with invalid username and invalidpassword',async({page})=>{
    /*await page.goto(' https://www.demoblaze.com ')
    const login=page.locator('#login2')
    await login.click()
    const username=page.locator("#loginusername")
    await username.fill("test19023")
    const password=page.locator("#loginpassword")
    await password.fill("120934")*/
    /*page.on('dialog',async dialog=>{
        expect(dialog.message()).toBe('User does not exist.')
        await dialog.accept()
    })*/
    //const loginbutton=page.locator('//button[@class="btn btn-primary" and text()="Log in"]')
    //await loginbutton.click()
    const usernamevalue=data.invalidlogin.usernamevalue
        const passwordvalue=data.invalidlogin.passwordvalue
        const message=data.invalidlogin.message1
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue,message)
   
})