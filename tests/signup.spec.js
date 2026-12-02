import { test,expect } from '@playwright/test'
import { Signup } from '../pages/signup'
import data from '../util/signup.json' with {type:'json'}
test('signup in playwright',async({page})=>{
    //await page.goto('https://www.demoblaze.com')
    //const signup=page.locator('#signin2')
    //await signup.click()
    //const username=page.locator('#sign-username')
    //await username.fill('testmerin2171')
    //const password=page.locator('#sign-password')
    //await password.fill('testmerin12032')
    //const signup1=page.locator('//button[text()="Sign up"]')
    //await signup1.click()
    //page.on('dialog', async dialog => {
       // expect(dialog.message()).toBe('Sign up successful.')
        //await dialog.accept()
        const usernamevalue=data.username
        const passwordvalue=data.password
        const signup=new Signup(page)
        await signup.navigatetourl()
        await signup.logindata(usernamevalue,passwordvalue)
        await signup.assertionfunction()
    })
    

    //await expect(page).toHaveURL('https://www.demoblaze.com/')
//})