class MyInfoPage{
    constructor(page){
        this.page = page;
        this.personalDetailsTitle = page.locator("//a[normalize-space()='Personal Details']");
        this.EmployeeFirstName = page.getByPlaceholder("First Name");
        this.EmployeeMiddleName = page.getByPlaceholder("Middle Name");
        this.EmployeeLastName = page.getByPlaceholder("Last Name");
        this.LicenseExpiryDate = page.locator("(//i[contains(@class,'oxd-icon bi-calendar oxd-date-input-icon')])[1]");
        this.saveButton = page.locator("");
    }

    async verifyPersonalDetailsTitle(){
        await expect(this.personalDetailsTitle).toBeVisible();
        await expect(this.personalDetailsTitle).toHaveText("Personal Details");
    }

    async enterEmployeeDetails(firstName,middleName,lastName){
        await this.EmployeeFirstName.fill(firstName);
        await this.EmployeeMiddleName.fill(middleName);
        await this.EmployeeLastName.fill(lastName);
    }

}

module.exports = MyInfoPage;