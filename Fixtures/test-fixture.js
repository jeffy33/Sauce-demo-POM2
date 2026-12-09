import { test as base, expect } from '@playwright/test';

import { SDloginpage } from '../Pages/SDloginpage';
import { Addtocartpage } from '../Pages/SDaddtocarttestpage';

export const test = base.extend({

    // Login fixture
    login: async ({ page }, use) => {
        const login = new SDloginpage(page);
        await use(login);
    },

    // Add to cart fixture
    Addtocartpage: async ({ page }, use) => {
        const Addtocart = new Addtocartpage(page);
        await use(Addtocart);
    },

});

export { expect };