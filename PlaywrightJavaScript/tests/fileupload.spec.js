const {test,expect}=require('@playwright/test')

test('fileUploadValidation',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.locator('#file-upload').setInputFiles("C:\\Users\\HP\\Pictures\\2DArrays_ExampleMemoryAllocation.png");
    await page.locator('#file-submit').click();

    await expect(page.locator('h3')).toHaveText("File Uploaded!");
    
});