import{test} from '@playwright/test'
import { Registerpage } from './object/demo'
import excel from 'exceljs'

import tdata from './object/demojson.json'

test('register a user', async({page}) => {

    await page.goto('https://demoapps.qspiders.com/ui?scenario=1')
  let rpage = new Registerpage(page)
  let data=new excel.Workbook()
  await data.xlsx.readFile('C:/Users/T selvamekala/OneDrive/Desktop/playwright/tests/object/testdata.xlsx')
let sh=await data.getWorksheet('Sheet1')

let name=await sh.getRow(1).getCell(1).toString()
let email=await sh.getRow(2).getCell(1).toString()
let pwd=await sh.getRow(3).getCell(1).toString()

console.log(name, email,pwd);
    // await rpage.nametf.fill('abc123')
    // await rpage.emailtf.fill('abc@123gmail.com')
    // await rpage.pwdtf.fill('abc@123')
    // await rpage.rgstrbtn.click()

//await rpage.registeraction('abc123','abc@123gmail.com','abc@123'  )

//await rpage.registeraction(tdata.name,tdata.email,tdata.passw)
await rpage.registeraction(name, email, pwd)

await page.pause()

    
})