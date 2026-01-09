export class Demo{

     /**
   * @param {import('playwright').Page} page
   */
    constructor(page)
    {

        this.page=page;
        this.name= page.getByPlaceholder('Enter Name')
        this.email=page.getByPlaceholder('Enter EMail');
        this.phone=page.locator('#phone');
    }


    async filll(name,mail,phone) {
        await this.name.fill(name);
        await this.email.fill(mail);
        await this.phone.fill(phone)

    }
}