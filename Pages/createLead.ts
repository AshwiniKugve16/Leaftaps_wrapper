import { PWWrapper } from "../helper/pwWrapper"
import { selectors } from "../locators/locators"

export class CreateLeadPage extends PWWrapper{

    async enterMandatoryFileds(cname:string, fname:string, lname:string){
        //await this.page.locator('#createLeadForm_companyName').fill(cname)
        //await this.page.locator('#createLeadForm_firstName').fill(fname)
        //await this.page.locator('#createLeadForm_lastName').fill(lname)

        //await this.clearAndFill('#createLeadForm_companyName',cname)
        //await this.clearAndFill('#createLeadForm_firstName',fname)
        //await this.clearAndFill('#createLeadForm_lastName',lname)  
        
        await this.clearAndFill(selectors.companyName,cname)
        await this.clearAndFill(selectors.firstName,fname)
        await this.clearAndFill(selectors.lastName,lname) 
     }

    async clickoncreateLeadSubmitBtn(){
        //await this.page.locator("//input[@type='submit']").click()
        //await this.click(".smallSubmit")

        await this.click(selectors.clickonCreateLeadSubmit)
       
    }
}