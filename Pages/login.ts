
import { Browser, chromium, Page } from "@playwright/test"
import { PWWrapper } from "../helper/pwWrapper"
import { selectors } from "../locators/locators"

export class LoginPage extends PWWrapper{

    async loadUrl(url:string){
        //await this.page.goto(url)
        await this.loadApplication(url)

    }

    async loginCredentials(username:string, password:string){
        //await this.page.locator("[id='username']").fill(username)
        //await this.page.locator("[id='password']").fill(password)

        //await this.clearAndFill("[id='username']",username) 
        //await this.clearAndFill("[id='password']",password)

        await this.clearAndFill(selectors.username,username)
        await this.clearAndFill(selectors.password,password)

    }

    async clickonLogin(){
        //await this.page.locator('.decorativeSubmit').click()
        //await this.click('.decorativeSubmit')

        await this.click(selectors.loginButton)

    }

 }


