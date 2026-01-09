import {test} from '@playwright/test'


test('multiwindows',async({browser})=>{
    const var1=await browser.newContext()
    const page=await var1.newPage()

    await page.goto('https://demoapps.qspiders.com/ui/browser?sublist=0')
    const var2=var1.waitForEvent('page')

    await page.getByRole('button',{name:'view more'}).first().click()
    const n1=await var2
    await n1.getByRole('button',{name:'Add to Cart'}).click()
    await page.pause()

    const pagetotal=var1.pages()
    console.log(pagetotal.length);

    console.log(await pagetotal[0].title());
console.log(await pagetotal[1].title());

await pagetotal[0].bringToFront()

await page.pause()

await pagetotal[0].close() 


    const pagetotal1=var1.pages()
    console.log(pagetotal1.length);

})