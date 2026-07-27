const {Given,When,Then} = require ('@cucumber/cucumber')
const {expect,chromium}= require('@playwright/test')
const{POManager}=require('../../pageObjects/POManager')

let poManager
let productPgae
let loginPage
let cartDetailsPage;

Given('User with valid {string} and {string}', async function (username, password) {
   poManager=new POManager(this.page);
   loginPage=poManager.getloginPage();
   productPgae=poManager.getproductPgae();
await loginPage.navigateto();
await loginPage.validatelogin(username, password);
});

When('user select product {string} and {string} click on cart', async function (product1,product2) {
  this.product1=product1;
  this.product2=product2;
  await productPgae.verifydatapopulated();
  await productPgae.addingproductToCart(product1,product2);
  await expect(this.page.getByText(product1)).toBeVisible();
 });


Then('user verify product in cart details page and click on checkout', async function(){
  cartDetailsPage= poManager.getcartDetailsPage();
  await cartDetailsPage.verifyProductDetails(this.product1, this.product2)
});

