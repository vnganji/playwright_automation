class LoginPage{


    constructor(page)
    {
       this.page=page;

        this.email= page.locator("#userEmail");
        this.password= page.locator("#userPassword");
        this.loginbtn=page.locator("[value='Login']");


    }


    async gotoUrl(){

        this.page.goto("https://rahulshettyacademy.com/client");
        await this.page.waitForLoadState('networkidle');


    }

    async login(email,password)
    {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginbtn.click();
    }
}

module.exports={LoginPage};