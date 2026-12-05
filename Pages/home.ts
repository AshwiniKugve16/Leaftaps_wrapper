
import { PWWrapper } from "../helper/pwWrapper";
import { selectors } from "../locators/locators"

export class HomePage extends PWWrapper{

    async clickonLeadsButton(){

        //await this.page.locator("//a[text()='Leads']").click()
        //await this.click("//a[text()='Leads']")

        await this.click(selectors.clickonLeads)
        
    }
}