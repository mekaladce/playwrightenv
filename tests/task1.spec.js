import {test, expect} from '@playwright/test'


test('page lanuch',async({page})=>{

   await page.goto("https://www.demoblaze.com/")

   await expect(page).toHaveURL('https://www.demoblaze.com/')
// await page.click("id=login2")
// await page.fill('id=loginusername','Mekala')
// await page.fill('id=loginpassword','Test@123')
// // await page.click('class=btn btn-primary')
// await page.pause()

let aa=await page.getByAltText('First slide')
await expect(aa).toBeVisible()

await page.pause()
let v=await page.$$('a')
for(let i of v)
 console.log(await i.textContent());
})


// let v1=await page.$$("id='tbodyid'//h4/a")

// for(let i of v1){
//     console.log(await v1.textContent());
// }