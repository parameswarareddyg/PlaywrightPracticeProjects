const {test,expect}=require('@playwright/test')

test('dropdown test',async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/signup')
    await page.locator("#state").selectOption({label:"Bihar"});

    await page.waitForTimeout(2000);
    await page.locator("#state").selectOption({value:"Jharkhand"});

    await page.waitForTimeout(2000);
    await page.locator("#state").selectOption({index:3});

    await page.waitForTimeout(2000);

    // const valstr=await page.locator("#state").textContent();
    // console.log(valstr);
    // expect(valstr.includes("Bihar")).toBeTruthy();

    const webelement = await page.$("#state")
    let allOptionList = await webelement.$$("option");
    console.log("Total Drop Down Options are : "+allOptionList.length);
    let ddstatus = false;
    for(let i=0;i<allOptionList.length;i++){
        let value = await allOptionList[i].textContent();
        console.log("Drop Down Value is : "+value);
        if(value.includes("Bihar")){
            ddstatus=true;
            break;
        }
    }
    expect(ddstatus).toBeTruthy();
    
    await page.locator("#hobbies").selectOption(["Playing","Swimming"]);
})