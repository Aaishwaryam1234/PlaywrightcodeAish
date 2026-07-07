const{LoginPage}=require('./LoginPage');
const{ProductPage}=require('./ProductPage');


class POManager{

    constructor(page){
        this.page=page
        this.loginPage=new LoginPage(this.page);
         this.productPgae=new ProductPage(this.page);
        

    }

    getloginPage(){
        return this.loginPage;
    }
     getproductPgae(){
         return this.productPgae;
     }
}
module.exports={POManager}
