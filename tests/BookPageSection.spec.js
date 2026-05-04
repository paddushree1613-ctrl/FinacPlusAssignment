import { test, expect } from '@playwright/test';
import Loginpage from '../PageObject/LoginPage';
import BookPageSection from '../PageObject/BookPage';
import fs from 'fs';

test.beforeEach(async ({ page }) => {
    const loginPage = new Loginpage(page);
    await loginPage.Navigate();
    await loginPage.Login('padmasree01', 'Padmasree@123');
}
)

test("validate book page section", async ({ page }) => {
    const bookpage = new BookPageSection(page);
    await bookpage.BookUrl();
    await bookpage.SearchBook('Learning JavaScript Design Patterns');
    await page.waitForTimeout(2000);
    await page.keyboard.press('Enter');

    const rows = page.locator('table tbody tr');
    const count = await rows.count();

    console.log("Row count:", count);

    let data = '';

    for (let i = 0; i < count; i++) {
        const row = rows.nth(i);

        const title = await row.locator('td').nth(1).textContent();
        const author = await row.locator('td').nth(2).textContent();
        const publisher = await row.locator('td').nth(3).textContent();

        const line = `Title: ${title?.trim()} | Author: ${author?.trim()} | Publisher: ${publisher?.trim()}\n`;

        console.log(line);
        data += line;
    }
    fs.writeFileSync('book_details.txt', data);

})