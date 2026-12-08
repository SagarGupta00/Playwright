import {test, expect} from "@playwright/test";

test("alttext",async({page})=> {
await page.goto("https://demo.nopcommerce.com/");
let logo = page.getByAltText("nopCommerce demo store");
await expect(logo).toBeVisible();
await logo.click();
});

