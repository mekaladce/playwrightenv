import {test} from '@playwright/test'


test('Testing browser open',async({browser})=>{

    const var1= await browser.newContext();
    let var2=await var1.newPage()
//var2.setViewportSize({width:1280 , height:100})
   await var2.goto('https://www.amazon.in/')

   await var2.screenshot({path: './snpsfile/pic1.png'})
   
   console.log(await var2.title());
   console.log(await var2.url());
   console.log(await var2.viewportSize());
   await var2.goBack();
   await var2.goForward();
   console.log("enter into page load");
   await var2.reload();
   console.log("done");

  let v=await var1.pages();
  console.log(v.length);

   let var3=await var1.newPage();
  await var3.goto("https://playwright.dev/");

  
   await var3.screenshot({path: './snpsfile/pic2.png', fullPage:true})
//   await var3.pause()

  let vv=await var1.pages();
  console.log(vv.length);
  await var3.close()
  console.log(vv.length);

})