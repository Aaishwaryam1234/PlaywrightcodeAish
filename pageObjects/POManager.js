const{LoginPage}=require('./LoginPage');
const{ProductPage}=require('./ProductPage');
const{CartDetails}=require('./CartDetails');
const{paymentDetails}=require('./paymentDetailsPage')

class POManager{

    constructor(page){
        this.page=page
        this.loginPage=new LoginPage(this.page);
         this.productPgae=new ProductPage(this.page);
        this.cartDetails=new CartDetails(this.page)
        this.paymentDetails=new paymentDetails(this.page)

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
     getpaymentDetails(){
return this.paymentDetails;
     }
}
module.exports={POManager}
