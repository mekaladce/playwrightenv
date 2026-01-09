import {test, expect} from '@playwright/test'
import { once } from 'node:cluster'


test('frame',async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/frames?sublist=0')

    let frame=await page.frameLocator('//iframe[@class="w-full h-96"]')
    await frame.getByLabel('Username:').fill('asd')
    await frame.getByLabel('Password:').fill('asd@123')

    await frame.getByRole('button',{name:'Login'}).click()
})



test.only('frame',async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui/frames/nested?sublist=1')

    let parentframe=await page.frameLocator('//iframe[@class="w-full h-96"]')
    let framee=await parentframe.frameLocator('iframe')
    await framee.getByLabel('Email:').fill('asddf@gmail.com')
    await frame.getByLabel('Password:',{exact:true}).fill('asd@123')

    await frame.getByRole('button',{name:'Login'}).click()
})