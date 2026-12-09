export class Addtocartpage {

    /**
     * @param {import('@playwright/test').Page} page
     */

    constructor(page) {

        this.page = page;
        this.producttext= page.getByText('Products')
        this.pricesortdrpdwn=page.getByLabel('Sort products')
        // Add to cart button
       this.Addtocartbtntxt = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');

// Cart item count
        this.addtocartbtntxt = page.locator('.shopping_cart_badge');
        this.addtocartbtnclick= page.locator('button:visible')
        this.addmycart = page.locator('.title');
        this.addtocartbtntxt = page.locator('.shopping_cart_badge');
        this.addmytextcart= page.getByText('Sauce Labs Backpack')
        this.checkoutbtntext= page.getByText('Sauce Labs Backpack')
        this.continueshpng=page.getByText('Continue Shopping')
        this.continueshpngbtn = page.locator("//button[@id='continue-shopping']");
        this.checkoutbtnclk = page.locator('[data-test="checkout"]');
        //Check out Information details
        this.firstname=page.getByLabel('First Name')
        this.lastname=page.getByLabel('Last Name')
        this.Zip=page.getByLabel('Zip/Postal Code')
        this.continuebtn=page.locator('#continue:visible')
        this.finishbtn=page.locator('[data-test="finish"]')
    }
}