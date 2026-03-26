const {test,expect} = require("@playwright/test")
const testdata=JSON.parse(JSON.stringify(require("../testdata.json")))

test.describe("Data Driven Login Test",function()
{
    for(const data of testdata)
    {
        test.describe(`Login with users ${data.username}`,function ()
        {
            test('Login into application ',async ({page})=>{
                await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
                await page.getByPlaceholder("Username").fill(data.username)
                await page.getByPlaceholder("Password").fill(data.password)
            });
        })

    }
});