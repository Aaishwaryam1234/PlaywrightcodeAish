const{Before}= require('@cucumber/cucumber')
const{After}=require('@cucumber/cucumber')
const{setDefaultTimeout}=require('@cucumber/cucumber')
const{chromium}=require('@playwright/test')
let browser

setDefaultTimeout(30000);

Before(async function(){
  console.log("before");
    browser= await chromium.launch({headless:false});
      const context= await browser.newContext();
    this.page= await context.newPage();
   
});

After(async function(){
await browser.close();
});