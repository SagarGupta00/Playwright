import {test, expect} from "@playwright/test";

test("learn_actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    let pageTitle = await page.title();
    console.log("Page Title is : " + pageTitle) ;
    const textBox = page.locator('#name');
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();
    const maxLenghtRetrun  = await textBox.getAttribute("maxLength");
    console.log("vairable 1 and 2 are :" + textBox + maxLenghtRetrun);
    expect(maxLenghtRetrun).toBe("15");

    
    })
