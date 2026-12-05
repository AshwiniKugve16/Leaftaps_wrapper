
//import {test} from "@playwright/test"
//import { LoginPage } from "../Pages/login"
import {test} from "../helper/customFixture"
import { ViewLeadPage } from "../Pages/viewLead"
import { WelcomePage } from "../Pages/welcome"
import { HomePage } from "../Pages/home"
import { LeadPage } from "../Pages/lead"
import { CreateLeadPage } from "../Pages/createLead"
import data from "../Data/login.json"
import dotenv from "dotenv"

dotenv.config({path:'Data/qa.env'})

//test('create Leads using POM', async({page})=>{
test('create Leads using POM', async({
    
        loginfix,
        welcomefix,
        homefix,
        leadfix,
        createLeadfix,
        viewLeadfix
    
})=>{

    //let loginp=new LoginPage(page)
    //await loginp.loadUrl("https://leaftaps.com/opentaps/control/main")
    await loginfix.loadUrl(process.env.lf_url as string) //reading data from .env file
    
    //await loginp.loginCredentials("democsr2","crmsfa")
    await loginfix.loginCredentials(data.username, data.password) //reading data from .json file
    await loginfix.clickonLogin()

    //let wp=new WelcomePage(page)
    await welcomefix.clickonCRMSFA()

    //let hp=new HomePage(page)
    await homefix.clickonLeadsButton()

    //let lp= new LeadPage(page)
    await leadfix.clickonCreateLeadButton()

    //let clp= new CreateLeadPage(page)
    await createLeadfix.enterMandatoryFileds(data.cname,data.fname,data.lname)
    await createLeadfix.clickoncreateLeadSubmitBtn()

    //let vlp=new ViewLeadPage(page)
    await viewLeadfix.verifyLead(data.fname,data.lname)



    //await vlp.closeBrowser()
})