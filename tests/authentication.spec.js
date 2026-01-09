import {test} from '@playwright/test'

test('authentication',async({browser})=>{

    let cont=await browser.newContext(
        {
            httpCredentials:{
                username:'admin',
                password:'admin'
            }
        }
    )

    let page=await cont.newPage()

    await page.goto('https://basic-auth-git-main-shashis-projects-4fa03ca5.vercel.app/')

    await page.pause()


})