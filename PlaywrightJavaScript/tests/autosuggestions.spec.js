const {test,expect} = require('@playwright/test')

test('autosuggestionsValidation',async({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator('textarea[name="q"]').fill("Playwright!");
    //await page.waitForSelector('//ul/li[@role="presentation"]');
    const suggestions = await page.$$('//ul/li[@role="presentation"]');

    for(let i=0;i<suggestions.length;i++){
        const suggestionText = await suggestions[i].textContent();
        
        if(suggestionText.includes("Automation")) {
            console.log("Clicking on suggestion: " + suggestionText);
            await suggestions[i].click();
            break;
        }
    }
    //await expect(page).toHaveURL(/search/);
});