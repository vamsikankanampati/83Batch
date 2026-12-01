//To provide all re-usable functions/methods related to whole application
import { Global } from "./Global";

//To provide all re-usable functions / methods related to whole application
export class General extends Global {
    async openApplication(){
        await this.page.goto(this.url);
        await this.page.locator(this.continue).click();
        console.log("Application Opened");
    }
    async login() {
        await this.page.locator(this.textbox_loginname).fill(this.username);
        await this.page.locator(this.textbox_password).fill(this.password);
        await this.page.locator(this.button_login).click();
        console.log("Login completed");
    }
    async logout() {
        await this.page.locator(this.link_logout).click();
        console.log("Logout completed");
    }
    async addNewEmployee() {
        const frame = this.page.frameLocator(this.frame_empInfo);
        await frame.locator(this.button_add).click();
        await frame.locator(this.textbox_empfirstname).fill(this.empfirstname);
        await frame.locator(this.textbox_emplastname).fill(this.emplastname);
        await frame.locator(this.button_save).click();
        console.log("New employee added");
    }
    async waitStmt() {
        await this.page.waitForTimeout(3000); // Wait for 3 seconds
        console.log("Waited for 3 seconds");
    }
}