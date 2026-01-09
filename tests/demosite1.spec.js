import {test,expect} from '@playwright/test'

import { Demo } from './object/demosite'

import tdata from './object/demojson.json'

test('register a user', async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

  let calll = new Demo(page)

  //await calll.filll(tdata.name,tdata.email,tdata.passw)
 // await calll.filll('adsff', 'email@gmail', 'pwd#rdfg@13')
})