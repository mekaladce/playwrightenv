import {test} from '@playwright/test'

test('keyboard action',async({page})=>{

    // await page.goto('https://demoapps.qspiders.com/ui/keyboard?sublist=0')

    // await page.locator('[name="handleInput"]').click()
    // await page.keyboard.type('Hello')

    // await page.keyboard.press('Enter')
    // await page.keyboard.down('Shift')
    // await page.keyboard.press('a')
    // await page.keyboard.up('Shift')


    await page.goto('https://www.amazon.in/')

    for(let i=0;i<5;i++){
        await page.keyboard.press('ArrowDown')
    }

   await page.waitForTimeout(2000)


})