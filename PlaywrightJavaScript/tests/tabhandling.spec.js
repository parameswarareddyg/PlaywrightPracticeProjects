const {test,expect} = require('@playwright/test');

test("windowHandlingValidation",async ({browser})=>{
    let context = await browser.newContext();
    
    let page=await context.newPage();
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.locator("#email1").fill("Paramesh@123");
    const [newPage]=await Promise.all([
        context.waitForEvent("page"),
        page.locator("(//a[contains(@href,'facebook')])[1]").click()
    ]);
    newPage.locator("//input[@name='email' and @type='text']").fill("facebook@gmail.com")
    
    await page.locator("//input[@name='password1']").fill("Password");
    await page.waitForTimeout(5000)
});