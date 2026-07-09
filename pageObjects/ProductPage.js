//productpage
class ProductPage{

    constructor(page){
        this.page=page
        this.productName=this.page.locator(".card-body")
        this.cart=this.page.getByRole('listitem').getByRole('button',{name:"Cart"})
        this.productloaded=this.page.locator('.card-body b')
    }

async verifydatapopulated(){
   await this.productloaded.first().waitFor();
}

async addingproductToCart(){
    await this.productName.filter({hasText:"ZARA COAT 3"}).getByRole('button',{name:"Add To Cart"}).click();
    await this.cart.click();
}
}
module.exports={ProductPage}