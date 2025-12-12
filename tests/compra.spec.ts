import { test, expect } from '@playwright/test';
import { LoginPage } from './Pages/LoguinPages.ts';
import { Products } from './Pages/ProductosPage.ts';

//const authFile = "playwright/.auth/user.json";

  test('Logueo exitoso', async ({ page }) => {
    const user = credentials.validUsers.standard;
    await page.goto('/')
    const login = new LoginPage(page)
    const product= new Products(page)
    await login.loginWithCredentials(user.username, user.password)
    await login.checkSuccessfulLogin();
    await product.addProductos();
    await product.goToCart();



    });

  