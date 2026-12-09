import { text } from 'node:stream/consumers';

export class SDloginpage {

    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;

        this.usernamefield = page.locator("#user-name")
        this.passwordfield =page.locator("#password")
        this.loginbtn = page.locator('#login-button')

    }
    
    async setValues(user, pass) {
        await this.usernamefield.fill(user);
        await this.passwordfield.fill(pass);
    }

    async loginclick() {
        await this.loginbtn.click();
    }
}

    

