const {Given,When,Then} = require ('@cucumber/cucumber')
const {expect,chromium}= require('@playwright/test')
const{POManager}=require('../../pageObjects/POManager')
const{getUser,getProducts}=require('../../utils/testData')

let poManager
let productPgae
let loginPage
let cartDetailsPage;
let paymentDetails;


Given('User {string} logs in with valid credentials', async function (userKey) {
   const {username, password} = getUser(userKey);
   poManager=new POManager(this.page);
   loginPage=poManager.getloginPage();
   productPgae=poManager.getproductPgae();
await loginPage.navigateto();
await loginPage.validatelogin(username, password);
});

When('user select products {string} and click on cart', async function (productKey) {
  const {product1, product2} = getProducts(productKey);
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

Then('verify username and payment details and place the order',async function(){
paymentDetails=poManager.getpaymentDetails();

await paymentDetails.updatePayementDetails();
await paymentDetails.updateshippingInformation();
});


