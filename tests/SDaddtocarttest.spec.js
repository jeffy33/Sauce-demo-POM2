import { test, expect } from '../Fixtures/test-fixture';

test.describe("Addtocart page", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://www.saucedemo.com/inventory.html");
        await expect(page).toHaveURL(/inventory.html/);
    });

    test("Validate product text", async ({ page }) => {
        await expect(page.locator('.title')).toHaveText('Products');
    });

    test("Product add to cart details", async ({ page, Addtocartpage }) => {

        // Sort products by price: Low to High
        await Addtocartpage.pricesortdrpdwn.selectOption({ value: "lohi" });

        // Add product to cart
        await expect(Addtocartpage.Addtocartbtntxt).toHaveText('Add to cart');
        await Addtocartpage.Addtocartbtntxt.click();

        // Validate cart count
        await expect(Addtocartpage.addtocartbtntxt).toHaveText('1');

        // Open cart
        await page.locator('.shopping_cart_link').click();

        // Validate cart details
        await expect(Addtocartpage.addmycart).toHaveText('Your Cart');
        await expect(Addtocartpage.addtocartbtntxt).toHaveText('1');
        await expect(Addtocartpage.addmytextcart).toBeVisible();
        await expect(Addtocartpage.continueshpng).toHaveText('Continue Shopping');
        await expect(Addtocartpage.continueshpngbtn).toBeVisible();
        await expect(Addtocartpage.checkoutbtnclk).toBeVisible();

        // Checkout
        await Addtocartpage.checkoutbtnclk.click();

        // Checkout Information
        await Addtocartpage.firstname.fill("Jeffy");
        await Addtocartpage.lastname.fill("George Wilson");
        await Addtocartpage.Zip.fill("689503");

        await Addtocartpage.continuebtn.click();

        // Finish checkout
        //await expect(Addtocartpage.finishbtn).toBeVisible();
        await Addtocartpage.finishbtn.click();


    });

});