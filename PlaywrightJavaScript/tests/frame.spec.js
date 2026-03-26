const {test,expect}=require('@playwright/test')

test('frameValidation',async({page})=>{
    await page.goto("https://www.hyrtutorials.com/p/frames-practice.html");
    const frame = await page.frameLocator("#frm1");
    frame.locator("#course").selectOption({label:"Dot Net"});
}); 