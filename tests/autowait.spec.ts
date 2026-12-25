import {test, expect} from "@playwright/test";

test("auto wait", async ({page})  => {
//addoing comments
await page.goto("https://demowebshop.tricentis.com/");
await expect(page).toHaveURL("https://demowebshop.tricentis.com/");


});