import {test,expect} from '@playwright/test'
import { Loginpagelogout } from '../pages/logout'
import data from '../util/login.json' with {type:'json'}
test('login with valid username and password',async({page})=>{
    
     const usernamevalue=data.validlogin.usernamevalue
        const passwordvalue=data.validlogin.passwordvalue
        const login=new Loginpagelogout(page)
        await login.navigatetoURL()
        await login.logindata(usernamevalue,passwordvalue)
        await login.assertionfunction()
})