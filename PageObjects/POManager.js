const {LoginPage} = require("./Loginpage");

class POManager
{


    constructor(page)
    {
       this.LoginPage=new LoginPage(page);
        

    }

    getLogoinPage(){

        return this.LoginPage;
    }

}

module.exports={POManager};