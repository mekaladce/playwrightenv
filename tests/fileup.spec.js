import {test, expect} from '@playwright/test'
import path from 'node:path'

test('file upload',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')
//console.log(__dirname);

await page.locator('#singleFileInput').setInputFiles('C:/Users/T selvamekala/OneDrive/Desktop/Playwrightnotes.docx')

await page.getByRole('button',{name:'Upload Single File'}).click()

let msg=await page.locator('#singleFileStatus').textContent()
console.log(msg);

expect(msg).toContain('Playwrightnotes.docx')

})
