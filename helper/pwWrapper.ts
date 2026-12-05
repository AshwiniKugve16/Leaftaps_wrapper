import { Page } from "@playwright/test"

export abstract class PWWrapper{

    page:Page
        
        constructor(temppage:Page){
            this.page=temppage
            
        }

        async loadApplication(url:string){
            try{
                await this.page.goto(url)
                console.log("logged in successfully")
            }
            catch(error){
                console.log("login not successful")
                //throw new Error
            }
        }

        async clearAndFill(locator:string,data:string){
            await this.page.locator(locator).clear()
            await this.page.locator(locator).fill(data)

        }

        async click(locator:string){
            await this.page.locator(locator).click()
        }
}