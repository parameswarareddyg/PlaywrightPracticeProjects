const {test,expect} = require('@playwright/test')

test.skip('handlealertsValidation',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog',async(dialog)=>{
        console.log("Dialog message: " + dialog.message());
        expect(dialog.type()).toContain('alert');
        await page.waitForTimeout(10000);
        await dialog.accept();
        expect(dialog.message()).toBe("I am a JS Alert");
    });

    await page.click("//li/button[text()='Click for JS Alert']");
});

test.skip('handleConfirmValidation',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog',async(dialog)=>{
        console.log("Dialog message: " + dialog.message());
        expect(dialog.type()).toContain('confirm');
        await page.waitForTimeout(10000);
        await dialog.accept();
        expect(dialog.message()).toBe("I am a JS Confirm");
    });

    await page.click("//li/button[text()='Click for JS Confirm']");
});

test('handleConfirmDismissValidation',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog',async(dialog)=>{
        console.log("Dialog message: " + dialog.message());
        expect(dialog.type()).toContain('confirm');
        await page.waitForTimeout(10000);
        await dialog.dismiss();
        expect(dialog.message()).toBe("I am a JS Confirm");
    });
});

     
test.skip('handlePromptAcceptValidation',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog',async(dialog)=>{
        console.log("Dialog message: " + dialog.message());
        expect(dialog.type()).toContain('prompt');
        await page.waitForTimeout(10000);
        await dialog.accept("Playwright");
        expect(dialog.message()).toBe("I am a JS prompt");
    });

    await page.click("//li/button[text()='Click for JS Prompt']");
});

test.skip('handlePromptDismissValidation',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on('dialog',async(dialog)=>{
        console.log("Dialog message: " + dialog.message());
        expect(dialog.type()).toContain('prompt');
        await page.waitForTimeout(10000);
        await dialog.dismiss();
        expect(dialog.message()).toBe("I am a JS prompt");
    });

    await page.click("//li/button[text()='Click for JS Prompt']");
});