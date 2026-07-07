

class LoginPage{

    constructor(page){
        this.page=page
       this.email= this.page.getByRole('textbox',{name: 'email@example.com'});
       this.password=page.getByRole('textbox', { name: 'enter your passsword' })
       this.signIn=page.getByRole('button',{name:"Login"})
    }
   
    async navigateto(){
       await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

   async validatelogin(username,password){
    console.log("dsfffff");
await this.email.fill(username);
await this.password.fill(password);
await this.signIn.click();
    }
}
module.exports={LoginPage}