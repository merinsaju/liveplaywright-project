import { test,expect } from '@playwright/test'
import { Signup } from '../pages/signup'
import data from '../util/signup.json' with {type:'json'}
test('signup in playwright',async({page})=>{
  
        const usernamevalue=data.username
        const passwordvalue=data.password
        const signup=new Signup(page)
        await signup.navigatetourl()
        await signup.logindata(usernamevalue,passwordvalue)
        await signup.assertionfunction()
    })
    
test('signup and click close',async({page})=>{
     const usernamevalue=data.username
    const passwordvalue=data.password
    const signup=new Signup(page)
    await signup.navigatetourl()
    await signup.dataclose(usernamevalue,passwordvalue)
    await signup.assertionfunction()
})

    
