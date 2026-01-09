import {test} from '@playwright/test'

import excel from 'exceljs'

test('excel write',async({page})=>{
    let book = new excel.Workbook()
    await book.xlsx.readFile('C:/Users/T selvamekala/OneDrive/Desktop/playwright/tests/object/testdata.xlsx')
   // let sheet=book.addWorksheet('Sheet2') //create new sheet n add data
   let sheet =book.getWorksheet('Sheet1') //exit excel n adding data
    sheet.getRow(2).getCell(3).value='Selva'
    await book.xlsx.writeFile('C:/Users/T selvamekala/OneDrive/Desktop/playwright/tests/object/testdata.xlsx')
})