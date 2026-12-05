
import{test as base} from "@playwright/test"
import { LoginPage } from "../Pages/login"
import { WelcomePage } from "../Pages/welcome"
import { HomePage } from "../Pages/home"
import { LeadPage } from "../Pages/lead"
import { CreateLeadPage } from "../Pages/createLead"
import { ViewLeadPage } from "../Pages/viewLead"

type myFixtures={

    //key:value
    loginfix:LoginPage
    welcomefix:WelcomePage
    homefix:HomePage
    leadfix:LeadPage
    createLeadfix:CreateLeadPage
    viewLeadfix:ViewLeadPage
}

export const test=base.extend<myFixtures>({

    //this will have both page reference and object 
    loginfix:async({page},use)=>{  //loginfix is fixture name use is going to be object, that returns new page
        let objlp= new LoginPage(page) //we are creating object inside fixture directly instead of creating object under page 
        await use(objlp) //new page reference
    },

    welcomefix:async({page},use)=>{
        let objwp= new WelcomePage(page)
        await use(objwp)
    },

    homefix:async({page},use)=>{
        let objhp=new HomePage(page)
        await use(objhp)
    },

    leadfix:async({page},use)=>{
        let objlf=new LeadPage(page)
        await use(objlf)
    },

    createLeadfix:async({page},use)=>{
        let objclf=new CreateLeadPage(page)
        await use(objclf)
    },

    viewLeadfix:async({page},use)=>{
        let objvl=new ViewLeadPage(page)
        await use(objvl)
    }
})