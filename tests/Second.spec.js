import {test} from '@playwright/test'



test('Register the user details',async({page})=>{


   await page.goto("https://demoapps.qspiders.com/ui?scenario=1")

   await page.locator('//input[@id="name"]').fill('adsd')
  await page.locator('//input[@name="email"]').fill('adsd@gmail.com')
  await page.locator('//input[@type="password"]').fill('abcvbnm')
  await page.locator("//button[text()='Register' ]").click()

  await page.pause()


  
//     //getByPlaceholder textfields
//    await page.getByPlaceholder('Enter your name').fill('abc')
    
// //    //getbylabel forms or textfeilds
//  await page.getByLabel('Email Id').fill('123')

// //    //getbytext 
//    await page.getByText('Without placeholder').click()


   //getbytitle

//    await page.getByTitle('Show products in category Electronics').nth(1).click()

   //getbyalttext images

   //await page.getByAltText('Picture for category Electronics').click()

   //getbyrole

   //await page.getByRole('button',{name:'Register'}).click()

})