const {test,expect}=require('@playwright/test')

test.only('verifyApplicationTitle',async({page})=>{
    await page.goto('https://www.google.com/');
    const title=await page.title();
    console.log(title);
    expect(title).toBe("Google");
    const url = await page.url();
    console.log(url);
    expect(url).toBe("https://www.google.com/");

    await expect(page).toHaveURL("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});