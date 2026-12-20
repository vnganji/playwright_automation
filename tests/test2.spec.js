const {test,expect}=require("@playwright/test");

test("test playwright loactors", async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //getBylabel loacator will identify the locator by label and perfrom the actions on the
    //element associated with that
    //for ex: radiobuttion associated with label as below
    //select an option from the select 
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Female");
    //if any element has placeholder attribute we cas use get by placeholder to perfrom the
    //action on it, in the below example, password field has placeholder
    await page.getByPlaceholder("Password").fill("abc123!");
    //get by role, we can use getbyrole by the element type as first parameyter (element type)
    //ex, button , it all get the button and then filter with desired button using attributes 
    //like name
    await page.getByRole("button",{name : "Submit"}).click();
    //get by text
    console.log(await page.getByText("Success! The Form has been submitted successfully!.").isVisible());
     expect(await page.getByText("Success! The Form has been submitted successfully!.").isVisible()).toBeFalsy();

}


);
