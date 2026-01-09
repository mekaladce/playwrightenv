import {test} from '@playwright/test'


test('test',async({page})=>{
    
    // await page.goto('https://www.saucedemo.com/')

    // await page.getByTestId('username').fill('asadsds')

//Button
    // await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
    // await page.getByRole('button',{name:'Yes'}).click()
    // console.log(await page.getByText('You selected "Yes"').textContent());
    // await page.pause()
//link
//   await page.goto('https://demoapps.qspiders.com/ui/link?sublist=0')
//      await page.getByRole('link',{name:'Women'}).click()
//      await page.pause()


//checkbox
//   await page.goto('https://demoapps.qspiders.com/ui/checkbox?sublist=0')
//      await page.locator('//input[@id="domain_a"]').click()
//      await page.pause()
// await page.locator('//input[@id="domain_a"]').uncheck()



//   await page.goto('https://demoapps.qspiders.com/ui/radio?sublist=0')
//      await page.locator('#attended').click()
//      await page.pause()

await page.goto('https://demoapps.qspiders.com/ui/table?scenario=1')
await page.waitForTimeout(2000)
let text=await page.locator('//tbody/tr/th').allTextContents()
console.log(text);


})