
import { test, expect } from '../Fixtures/test-fixture';

test.describe("LOGIN", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(process.env.BASEURL);
    });

    test("Invalid login", async ({ page, login }) => {

        await login.setValues("ar123@", "123");

        await login.loginclick();

        await expect(page).toHaveURL("https://www.saucedemo.com/");

    });

});

