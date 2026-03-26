const {test,expect}=require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');
const SearchMenu = require('../pages/SearchMenu');
const MyInfoPage = require('../pages/MyInfoPage');
const logintestData = require("../jsondata/validlogindata.json");

test("VerifyMyInfoMenu",async ({page})=>{
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await loginPage.loginIntoApplication(logintestData.username,logintestData.password);
    //await page.pause();
    await page.waitForLoadState("networkidle");
    await homePage.verifyDashboardTitle();
    const searchMenu = new SearchMenu(page);
    await searchMenu.searchMyInfoMenu();
    const myInfoPage = new MyInfoPage(page); 
    await expect(myInfoPage.personalDetailsTitle).toHaveText("Personal Details");
    //await myInfoPage.verifyPersonalDetailsTitle();
    await myInfoPage.enterEmployeeDetails("John","K","Smith");
},{timeout : 60000});