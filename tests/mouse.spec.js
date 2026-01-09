import {test} from '@playwright/test'

test('mouse event',async({page})=>{

    // await page.goto('https://demoapps.qspiders.com/ui/button?sublist=0')
    // await page.getByRole('button',{name:'Yes'}).click()

    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1')
    // await page.getByRole('button',{name:'Right Click'}).click({button:'right'})

    
    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2')
    // await page.getByRole('button',{name:'Yes'}).click({clickCount:5})


    // await page.goto('https://demoapps.qspiders.com/ui/button/buttonDisabled?sublist=4')
    // await page.locator('#submit').click({focus:true})
    //await page.locator('#submit').dispatchEvent('click')


    // await page.goto('https://demoapps.qspiders.com/ui/clickHold?sublist=0')
    // await page.locator('#circle').hover()
    // await page.mouse.down()

    // await page.waitForTimeout(2000)
    // await page.mouse.up()

//     await page.goto('https://demoapps.qspiders.com/ui/mouseHover?sublist=0')
//     await page.locator('[class="w-5 h-5 mt-5 ml-3 cursor-pointer "]').hover()
//     await page.waitForTimeout(1000)
//     await page.mouse.move(1000,1000)

// await page.goto('https://demoapps.qspiders.com/ui/scroll/newTabVertical')
// // await page.mouse.wheel(0,1000)

// await page.locator('[type="checkbox"]').scrollIntoViewIfNeeded()

//--------Drop n drop using mouse n dragto method----------

//await page.goto('https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2')
// let a=await page.getByText('Mobile Charger')
// let b=await page.locator('//div[text()="Mobile Accessories"]/parent::div')
// await a.dragTo(b)

//await page.getByText('Mobile Charger').dragTo(page.locator('//div[text()="Mobile Accessories"]/parent::div'))

// await page.getByText('Mobile Charger').hover()
// await page.mouse.down()
// await page.locator('//div[text()="Mobile Accessories"]/parent::div').hover()
// await page.mouse.up()

await page.goto('https://demoapps.qspiders.com/ui/dragDrop?sublist=0')
await page.getByText('Drag Me').hover()
await page.mouse.down()
await page.mouse.move(100,300)
await page.mouse.up()



await page.waitForTimeout(3000)
 })