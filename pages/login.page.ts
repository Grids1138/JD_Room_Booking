//loginpage.ts
import { expect, Locator, Page } from '@playwright/test';


export class RestfulBookerHomePage {

    readonly page: Page;
    readonly checkin: Locator;
    readonly checkout: Locator;
    readonly checkindatePicker: Locator;
    readonly checkoutdatePicker: Locator;
    readonly checkAvailability: Locator;
 

    constructor(page: Page) {
    this.page = page;
    this.checkin = page.getByText('Check In');
    this.checkout = page.getByText('Check Out');
    this.checkindatePicker = page.getByRole('textbox').first();
    this.checkoutdatePicker = page.getByRole('textbox').nth(1);
    this.checkAvailability = page.getByRole('button', { name: 'Check Availability' });
    }

  async navigate() {
    await this.page.goto('https://automationintesting.online');
  }



}




/*


export class ResfulBookerHomePage {
readonly url ="https://automationintesting.online"
readonly page: Page; 
//readonly browserstackLogo: Locator;
//readonly productsMenu: Locator;
//readonly productmenudropdown: Locator;
public availabilitypanel: Locator;

constructor(page: Page) {
this.page = page;
//this.browserstackLogo = page.locator('#logo');
//this.productsMenu = page.locator('#product-menu-toggle');
//this.productmenudropdown = page.locator('#product-menu-dropdown >div > ul >li >a >div[class="dropdown-link-heading"]');
this.availabilitypanel = page.getByText('Check Availability & Book Your StayCheck InCheck OutCheck Availability')
}

async goto(){
await this.page.goto(this.url);
}
async clickOnProducts(){
await this.productsMenu.waitFor({state:"visible"});
await this.productsMenu.click();
}
}

*/