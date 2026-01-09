import {test} from '@playwright/test'

test('Login demo site',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Xpath
    await page.locator('//input[@id="name"]').fill('Mekala')
   
    //Getbyplaceholder

    await page.getByPlaceholder('Enter EMail').fill('mekala12@gmail.com')

    //getby xpath
    
 await page.locator('//input[@id="phone"]').fill('9875543477')

 await page.locator('//*[@id="textarea"]').fill('51, North St, Chennai - 600041')

 //CSS

 await page.locator('#female').check()

 //label
 await page.getByLabel('Sunday').check()

  await page.getByLabel('Monday').check()

   await page.getByLabel('Thursday').check()

    await page.getByLabel('Monday').uncheck()

//await page.locator('//*[@id="country"]/option[8]').check()

await page.locator('#country').selectOption({index:5})

await page.locator('#colors').selectOption({index:3})

await page.locator('#animals').selectOption({index:5})

await page.pause()

 //await page.getByRole('button', {name:'Submit'}).click()

})