import { expect } from "@playwright/test";

class BookStore{
    constructor(page){
        this.page=page;
        this.searchBox=page.locator('#searchBox');
    }
    async BookUrl(){
        await this.page.goto('https://demoqa.com/books');
    }
    async SearchBook(bookname){
        await this.searchBox.fill(bookname);
        await expect(this.searchBox).toHaveValue(bookname);
    }
}export default BookStore;