const {test,expect,request}=require("@playwright/test");
const { validateHeaderName } = require("http");

const reqpayload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};

let token;
test.beforeAll("loginApItest",async ()=>

    {
        const APIcontext = await request.newContext();
       const APIResponse= await APIcontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",

            {
                data:reqpayload
            }
        )

        expect(APIResponse.ok).toBeTruthy();
        const APIResponseJson = await APIResponse.json();
         token  = APIResponseJson.token;
       console.log(token);

            
        





    }

);

test("dummy test",async ({page})=>
{
console.log("dummy test");

page.addInitScript(value=>

    {window.localStorage.setItem('token',value);},token);
   await page.goto("https://rahulshettyacademy.com/client");
   await  page.waitForLoadState('networkidle');
    
}
);


