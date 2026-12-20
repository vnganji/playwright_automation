const{test, expect}=require('@playwright/test');
//browser is a fixture = global fixture avialable to all the tests
//send browser as a parameter to test function
//playwright fciture wrap it in a curly  braces
test('first playwright browser context test',async ({browser})=>
{
     const context = await browser.newContext();
     const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
});


test('second playwright direct page fixture test',async ({page})=>
{

    //tale default browser context, no need to set any options to the browser, directly page will
    //be used, the below 2 commented lines will be exceuted by default
     //const context = await browser.newContext();
     //const page = await context.newPage();
     await page.goto("https://www.google.com");
     await expect(page).toHaveTitle("Google");
});

test('third playwright test - play with elements',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("venkatganji");
    await page.locator("[type='password']").fill("ganji")
    const stud_dropdown=await page.locator("select.form-control");
    await stud_dropdown.selectOption("Teacher");
    

}
);

test('fourth test radio buttons and check box ', async ({page})=>
{

     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const radio_btn=await page.locator(".radiotextsty").last();
    await expect(page.locator(".radiotextsty").first()).toBeChecked();
    await radio_btn.click();
    await page.locator("text='Okay'").click();
    await expect(radio_btn).toBeChecked();


});


test('fifth test working on child windows',async({browser})=>
{
     const context = await browser.newContext();
     const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const doclink=  await page.locator(".blinkingText");
     
     const [newpage]=await Promise.all(
          
          [
               context.waitForEvent('page'),
               doclink.click(),
     ]);

     //perform the action on the new page opened
     const text = await newpage.locator(".red").textContent();
     console.log(text);
     

}
);

test('sixth difference between textcontent and inputvalue', async ({page})=>
{
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.locator("#username").textContent());
    await page.locator("#usernam").fill("venkatganji");

    // though value is filled it will display the value when the dom is loaded that is 
    //empty value
      console.log(await page.locator("#username").textContent());
      //to get the value entered at run time, use inputvalue
         console.log(await page.locator("#username").inputValue());

}


)