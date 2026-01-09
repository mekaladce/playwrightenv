import {test, expect} from '@playwright/test'

//npx playwright test --grep "@smoke"--grep "@reg"
test('assertion check',async({page})=>{


     await page.goto('ui?scenario=1')
    // await expect(page).toHaveTitle('DemoApps | Qspiders ')
    // //     //actual titlte vs expected title 

    await expect(page).toHaveURL('https://demoapps.qspiders.com/ui?scenario=1')




    // await page.goto('https://www.amazon.in/')

    // await expect.soft(page).toHaveURL('https://www.amazon.in/')

    await expect(page).toBeTruthy()

    await expect(page.locator('#name')).toBeEmpty()

    await page.locator('#name').fill('Mekala')
    await expect(page.locator('#name')).toBeEditable()
    


//   //  await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in')
// await except(page).toHaveURL('https://www.amazon.in')
    


    // await page.goto('https://demoapps.qspiders.com/ui/table?scenario=1')

    // await expect(page.locator('//tbody//tr//th')).toHaveCount(4)
    // await expect(page.locator('//tbody//tr//th')).toBeTruthy()
    // await expect(page.locator('//tbody//tr//th')).toContainText(['APPLEIPhone'])
// let a=await page.locator('//tbody//tr//th').allTextContents()

// console.log(a);

// let bb=['Levis Shirt', 'SAMSUNG Galaxy', 'APPLEIPhone', 'HP Envy']
//  await except(bb).toEqual(['Levis Shirt', 'SAMSUNG Galaxy', 'APPLEIPhone', 'HP Envy'])


})