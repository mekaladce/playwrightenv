import {test} from '@playwright/test'

test('Searrchbar',async({page})=>{


    await page.goto('https://www.amazon.in/')
    await page.pause()
    await page.locator('//input[@id="twotabsearchtextbox"]').fill('Dress')

    let eleindex=await page.locator('//div[@class="left-pane-results-container"]/div').all()

console.log(eleindex);

for(let i of eleindex){
    let text=await i.textContent()
    console.log(text);

    if(text.includes('women cotton pure')){
        await i.click()
        break
    }
}

await page.pause()
})