const Module = require("node:module");

class SearchMenu{
    constructor(page){
        this.page = page;
        this.SearchMenu = page.getByPlaceholder("Search");
        this.AdminMenu = page.locator("//a/span[text()='Admin']");
        this.MyInfoMenu = page.locator("//a/span[text()='My Info']");
    }
                                                    
    async searchAdminMenu()
    {
        await this.SearchMenu.fill("Admin");
        await this.AdminMenu.click();
    }

    async searchMyInfoMenu(){
        await this.SearchMenu.fill("My Info");
        await this.MyInfoMenu.click();
    }
}

module.exports = SearchMenu;