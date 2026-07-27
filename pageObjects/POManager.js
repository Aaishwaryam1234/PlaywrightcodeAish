const{LoginPage}=require('./LoginPage');
const{ProductPage}=require('./ProductPage');
const{CartDetails}=require('./CartDetails')

class POManager{

    constructor(page){
        this.page=page
        this.loginPage=new LoginPage(this.page);
         this.productPgae=new ProductPage(this.page);
        this.cartDetails=new CartDetails(this.page)

    }

    getloginPage(){
        return this.loginPage;
    }
     getproductPgae(){
         return this.productPgae;
     }
     getcartDetailsPage(){
        return this.cartDetails;
     }
}
module.exports={POManager}
