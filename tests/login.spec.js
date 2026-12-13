import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/login'
import data from '../util/login.json' with {type:'json'}
test('login with valid username and password',async({page})=>{
     const usernamevalue=data.validlogin.usernamevalue
        const passwordvalue=data.validlogin.passwordvalue
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue)
        await login.assertionfunction(usernamevalue)
})
test('login with invalid username and validpassword',async({page})=>{
     const usernamevalue=data.invalidusername.usernamevalue
        const passwordvalue=data.invalidusername.passwordvalue
        const message=data.invalidusername.message1
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue,message)
        await login.assertionfunction2(message)

})
test('login with valid username and invalidpassword',async({page})=>{
    const usernamevalue=data.invalidpassword.usernamevalue
        const passwordvalue=data.invalidpassword.passwordvalue
        const message=data.invalidpassword.message1
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue,message)
        await login.assertionfunction3(message)
})
test('login with invalid username and invalidpassword',async({page})=>{
    const usernamevalue=data.invalidlogin.usernamevalue
        const passwordvalue=data.invalidlogin.passwordvalue
        const message=data.invalidlogin.message1
        const login=new Loginpage(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue,message)
        await login.assertionfunction4(message)
   
})