const {Given,When,Then} = require ('@cucumber/cucumber')
const {expect,chromium}= require('@playwright/test')
const{POManager}=require('../../pageObjects/POManager')
let poManager
Given('User with valid {string} and {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  console.log("fsdsf");
   poManager=new POManager(this.page);
console.log("login");
 const loginPage= poManager.getloginPage();
await loginPage.navigateto();
await loginPage.validatelogin(username, password);


//       await page.waitForLoadState('networkidle');
//    await page.locator('.card-body b').first().waitFor();
   
//  await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
//  .getByRole('button',{name:"Add To Cart"}).click();
// await page.getByRole('listitem').getByRole('button',{name:"Cart"}).click()
// await page.pause();
// await expect(page.getByText("ZARA COAT 3")).toBeVisible();
// await page.getByRole('button',{name:"Checkout"}).click();
// await expect(page.getByText(username)).toBeVisible();
//   return await context.close();
// });
});

When('user select product {string} and  click on cart', async function (product) {
  const productPgae=poManager.getproductPgae();
  console.log("test");
  await productPgae.verifydatapopulated();
  await productPgae.addingproductToCart();
  await expect(this.page.getByText("ZARA COAT 3")).toBeVisible();


 });

// Then('item added to cart', function () {
//   // Write code here that turns the phrase above into concrete actions
//   return 'pending';
// });
