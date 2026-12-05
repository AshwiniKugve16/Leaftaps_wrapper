import { PWWrapper } from "../helper/pwWrapper";
import { selectors } from "../locators/locators"

export class LeadPage extends PWWrapper{

    async clickonCreateLeadButton(){
        //await this.page.locator("//a[text()='Create Lead']").click()
        //await this.click("//a[text()='Create Lead']")

        await this.click(selectors.clickonCreateLead)
    }
}