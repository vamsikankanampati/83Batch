//To provide actual automation scripts 
import { test } from "@playwright/test";
import { General } from "../lib/General";

test("@smoke_TC001 - Login_Logout", async ({ page }) => {
    //---Test Steps
   let obj = new General(page);
   await obj.openApplication();
   await obj.login();
   await obj.logout();
console.log("loginout-execution is completed")
});
