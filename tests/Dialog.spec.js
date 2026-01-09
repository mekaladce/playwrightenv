import {test} from '@playwright/test'

// test('dialog box',async({page})=>{

//     await page.goto('https://demoapps.qspiders.com/ui/alert?sublist=0')
//     page.on('dialog',async(dialog)=>{
//     console.log(await dialog.message())
//     console.log(await dialog.type())

//     await dialog.accept()

// })

// await page.locator('//tbody//tr//td/input').first().check()
// await page.getByRole('button',{name:'Delete'}).click()

// await page.pause()
// })

test('confirm dialogs', async({page}) => {

    await page.goto('https://demoapps.qspiders.com/ui/alert?sublist=0')
    page.on('dialog', async(dialog)=>{

        console.log(await dialog.message());
        console.log(  await dialog.type());
        await page.waitForTimeout(1000)
        
        await dialog.accept() //to click on ok in popup
    
    })
    await page.locator('//tbody//tr//td/input').first().check()
    await page.getByRole('button', {name:'Delete'}).click()

    await page.pause()
    
});