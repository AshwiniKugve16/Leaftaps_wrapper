import { PWWrapper } from "../helper/pwWrapper";
import {expect} from "@playwright/test"
import { selectors } from "../locators/locators"

export class ViewLeadPage extends PWWrapper{

    async verifyLead(expfname:string, explname:string){
       // await expect(this.page.locator('#viewLead_companyName_sp')).toBeVisible()
        

        let firstName=await this.page.locator(selectors.expectedfname).innerText()
        console.log(firstName)

        expect(firstName).toBe(expfname)
        await expect(this.page.locator(selectors.expectedfname)).toHaveText(expfname)

        let lastName=await this.page.locator(selectors.expectedlname).innerText()
        console.log(lastName)

        expect(lastName).toBe(explname)
        await expect(this.page.locator(selectors.expectedlname)).toHaveText(explname)

    }

}
