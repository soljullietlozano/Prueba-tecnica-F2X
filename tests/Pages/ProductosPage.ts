import { Locator, Page, expect } from "@playwright/test";

export class Products {



    private readonly item_1: Locator
    private readonly item_2 : Locator
    private readonly buttonCart: Locator
    private readonly backProducts: Locator
    private readonly ShopingCart: Locator
  

    constructor(page: Page) {
        this.item_1= page.locator('[data-test="item-4-title-link"]')
        this.item_2 = page.locator('[data-test="item-0-title-link"]')
        this.buttonCart= page.locator('[data-test="add-to-cart"]')
        this.backProducts= page.locator('[data-test="back-to-products"]')
        this.ShopingCart= page.locator('[data-test="shopping-cart-link"]')
      
    }

      async addProductos( ) {
        await this.item_1.click()
        await this.buttonCart.click()
        await this.backProducts.click();
        await this.item_2.click()
        await this.buttonCart.click()
    }

     async goToCart() {
        await this.ShopingCart.click();
        console.log(` Navegando al carrito de compras`);
    }

     async validationProduct() {
        await this.ShopingCart.click();
        console.log(` Navegando al carrito de compras`);
    }

    }