class paymentDetails{

    constructor(page){
        this.page=page;
        this.creditCard= this.page.locator('.field').locator('.input').first();
        this.expiryDatemonth= this.page.locator('select.input.ddl').first();
        this.expiryDateYear= this.page.locator('select.input.ddl').nth(1);
        this.nameOnCard= this.page.locator("//div[@class='payment__info']//div[3]//div[1]//input[1]")
        this.countryfield=this.page.getByPlaceholder('Select Country')
        this.countryselection=this.page.getByText('India', {exact:true})
    }
async updatePayementDetails(){
await this.creditCard.clear();
await this.creditCard.fill("12334");
await this.expiryDatemonth.selectOption("09");
await this.expiryDateYear.selectOption("16");
await this.nameOnCard.fill("Aishwarya")
}
async updateshippingInformation(){
    await this.page.pause();
    await this.countryfield.pressSequentially('India');
    await this.countryselection.click();
}
}

module.exports={paymentDetails}