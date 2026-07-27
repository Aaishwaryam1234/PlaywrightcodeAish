//productpage
const {expect} = require('@playwright/test');

class ProductPage{

    constructor(page){
        this.page=page
        this.productName=this.page.locator(".card-body")
        this.cart=this.page.getByRole('listitem').getByRole('button',{name:"Cart"})
        this.productloaded=this.page.locator('.card-body b')
        this.cartValue=this.page.locator('label:has-text("2")')
    }

async verifydatapopulated(){
   await this.productloaded.first().waitFor();
}

async addingproductToCart(productName1,productName2){
    await this.productName.filter({hasText:productName1}).getByRole('button',{name:"Add To Cart"}).click();
    await this.productName.filter({hasText:productName2}).getByRole('button',{name:"Add To Cart"}).click();
    await expect(this.cartValue).toBeTruthy();
     await this.cart.click();
}

async verifyaddedtoCart(){
    await expect(this.cartValue).toHaveText(/2/);
     await this.cart.click();
}
}
module.exports={ProductPage}