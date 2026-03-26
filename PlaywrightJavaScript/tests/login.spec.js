const{test,expect}=require('@playwright/test');
test.use({viewport:{width:1280,height:720}});

test('verifyLogin',async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill("Admins",{delay:100});
    await page.locator("input[type='password']").fill("admin123",{delay:100});
    await page.locator("button[type='submit']").click();

    await expect(page).toHaveURL(/dashboard/);
    await page.getByAltText("profile picture").click();
    await page.getByRole("menuitem",{name:"Logout"}).click(); 
    
    await expect(page).toHaveURL(/login/);
});