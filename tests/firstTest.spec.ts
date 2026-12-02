import {test, expect} from "@playwright/test";

test("Open_Webage",async({page})=> {
await page.goto("https://www.automationexercise.com/");
let ptitle = await page.title();
console.log("Page Title is : " + ptitle);
await expect(page).toHaveTitle("Automation Exercise");



})