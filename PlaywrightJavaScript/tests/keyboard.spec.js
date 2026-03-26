const {test,expect} = require('@playwright/test')

test('keyboardValidation',async({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator('textarea[name="q"]').fill("Playwright!");
    // await page.locator('textarea[name="q"]').press("Enter");
    // await expect(page).toHaveURL(/search/); 

    // await page.locator('textarea[name="q"]').press("Control+A");
    // await page.locator('textarea[name="q"]').press("Control+C");
    // await page.locator('textarea[name="q"]').press("Backspace");
    // await page.waitForTimeout(2000);
    // await page.locator('textarea[name="q"]').press("Control+V");
    // await page.locator('textarea[name="q"]').press("Enter");
    // await expect(page).toHaveURL(/search/);

    await page.locator('textarea[name="q"]').press("Control+ArrowLeft");
    await page.keyboard.down("Shift");
    await page.waitForTimeout(2000);
    for(let i=0;i<"wright".length;i++){
        await page.keyboard.press("ArrowLeft");
        await page.waitForTimeout(2000);
    }
    await page.keyboard.up("Shift");
    await page.waitForTimeout(2000);
    await page.keyboard.press("Backspace");
    await page.waitForTimeout(2000);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/search/);
});