import {expect} from '@playwright/test';
import BookStore from './Bookpage';
class LoginPage{
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#userName');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('button[type="submit"]');
        this.bookStoreButton = page.locator('//a[@href="/books"]');
        this.loginButton =page.locator('#login');
        this.usernameValidate=page.locator('#userName-value')
        this.logoutButton=page.locator('//div[@id="books-wrapper"]//descendant::button[@id="submit"]');
    }
 async Navigate() {
        await this.page.goto('https://demoqa.com/');
        await this.bookStoreButton.click();
        await this.loginButton.click();
    } 
    async Login(username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async validateLogin(){
        await expect(this.usernameValidate).toHaveText('padmasree01');
        await expect(this.logoutButton).toBeVisible();  
}


}
export default LoginPage;