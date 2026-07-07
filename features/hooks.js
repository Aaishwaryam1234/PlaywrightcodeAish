const{Before}= require('@cucumber/cucumber')
const{chromium}=require('@playwright/test')


Before(async function(){
  console.log("before");
     const browser= await chromium.launch({headless:false});
      const context= await browser.newContext();
    this.page= await context.newPage();
   
});