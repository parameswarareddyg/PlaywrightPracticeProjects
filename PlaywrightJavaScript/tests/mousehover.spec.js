const {test,expect}=require('@playwright/test')

test('mousehoverValidation',async({page})=>{
    await page.goto("https://freelance-learn-automation.vercel.app/login");

    await page.getByPlaceholder("Enter Email").fill("admin@email.com");
    await page.getByPlaceholder("Enter Password").fill("admin@123");
    await page.getByRole("button",{name:'Sign in'}).click();
    await page.waitForTimeout(2000);

    // await page.getByText("Manage").hover();
    await page.locator("//span[text()='Manage']").hover();
    // await page.getByAltText("manage category").click();
    const [newPage] = await Promise.all(
        [
            page.waitForEvent('popup'),
            page.locator("//a[normalize-space()='Manage Categories']").click()
        ]
    )
    await newPage.waitForLoadState();
    await expect(newPage).toHaveURL(/manage/)
    
});