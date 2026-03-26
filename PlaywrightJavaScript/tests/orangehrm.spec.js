const {test,expect} = require('@playwright/test')
const testdata = JSON.parse(JSON.stringify(require('../userlogindata.json')))

test.describe("Orange Hrm Application",function (){
    for(const data of testdata)
    {
        test(`Login To Application with ${data.username}`,async ({page})=>{
            await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
            await page.getByPlaceholder("Username").fill(data.username)
            await page.getByPlaceholder("Password").fill(data.password)
            await page.locator("//button[@type='submit']").click();
            await page.waitForLoadState();
            await expect(page).toHaveURL(/dashboard/);
        })
    }
})


// test("Login with Invalid user Data",({page})=>{

// })