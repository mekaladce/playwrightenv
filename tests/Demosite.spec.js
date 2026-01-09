import {test, expect} from '@playwright/test'

test('Demo website testing',async({page})=>{


    await page.goto('https://testautomationpractice.blogspot.com/')
    
//get by placeholder
// await page.getByPlaceholder('Enter Name').fill('Mekala')
//By CSS
//await page.locator('#name').fill('MEKA')

// await page.fill('//input[@id="name"]','Mekala')

// await page.getByPlaceholder('Enter EMail').fill('mwrees@gmail.com')

// await page.locator('//input[@id="phone"]').fill('9876543213') 

// await page.locator('#textarea').fill('1/24 north st, chennai')

//await page.getByLabel('Female').check()

// let a=await page.getByLabel('Female');
// await a.check()

// await expect(a).toBeChecked()
// console.log(a);

await page.check('//input[@id="sunday"]');

let a=await page.locator('#country option').all()
console.log(a);

//await page.selectOption('#country',"China")

for(let i=0;i<a.length;i++){
   // console.log(i);
    let j=await i.textContent()
    
//console.log(j);
    if(j.includes('India')){
        console.log("hiiiiiiii");
       await page.locator('#country').selectOption({index:[i]})
       break;
    }
}

    await page.waitForTimeout(6000)
})