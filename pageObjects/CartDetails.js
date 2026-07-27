const {expect} = require('@playwright/test');
class CartDetails{
constructor(page){
    this.page=page
    this.product=this.page.locator('.cartSection')
    this.checkout=this.page.getByRole('button',{name:'Checkout'})

}
async verifyProductDetails(product1,product2){
await expect(this.product.filter({hasText:product1})).toBeVisible();
await expect(this.product.filter({hasText:product2})).toBeVisible();
await this.page.locator('.subtotal').getByRole('button',{name:'Checkout'}).click();
}
}
module.exports={CartDetails}