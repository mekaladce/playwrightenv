import{test} from '@playwright/test'

test('Register the user',async({page})=>{

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
    await page.locator('//input[@id="name"]').fill('abc')
    await page.locator('//input[@type="email"]').fill('abc@gmail.com')
    await page.locator('//input[@id="password"]').fill('abc@123')
    await page.locator("//button[text()='Register']").click()
    await page.pause()


})