import {test,expect} from '@playwright/test';
import Loginpage from '../PageObject/LoginPage';
test("validate login functionality",async({page})=>{
    const loginPage = new Loginpage(page);
    await loginPage.Navigate();
    await loginPage.Login('padmasree01','Padmasree@123');
    await loginPage.validateLogin();
    await loginPage.Bookstore('Learning JavaScript Design Patterns');

})