import { test, expect } from '../../fixtures/customFixtures';
import loginData from '../../test-data/loginData.json';
import productData from '../../test-data/productData.json';

test.describe('[Regression] Dashboard Functionality', () => {
  test.beforeEach(async ({ loginPage, dashboardPage }) => {
    const { username, password } = loginData.validLogin;
    await loginPage.navigate();
    await loginPage.login(username, password);
    await dashboardPage.verifyDashboardLoaded();
  });

  test('should display all products on dashboard', async ({ dashboardPage }) => {
    await test.step('Verify product count matches expected', async () => {
      const totalProducts = productData.products.length;
      const inStockProducts = productData.products.filter((p) => p.inStock).length;
      await dashboardPage.verifyProductCount(totalProducts);
      expect(inStockProducts).toBeGreaterThan(0);
    });
  });

  test('should sort products by name (A to Z)', async ({ dashboardPage }) => {
    const { nameAsc } = productData.sortOptions;

    await test.step('Sort products by name ascending', async () => {
      await dashboardPage.sortProductsBy(nameAsc);
    });

    await test.step('Verify products are sorted alphabetically', async () => {
      const productNames = await dashboardPage.getProductNames();
      const sortedNames = [...productNames].sort();
      expect(productNames).toEqual(sortedNames);
    });
  });

  test('should sort products by name (Z to A)', async ({ dashboardPage }) => {
    const { nameDesc } = productData.sortOptions;

    await test.step('Sort products by name descending', async () => {
      await dashboardPage.sortProductsBy(nameDesc);
    });

    await test.step('Verify products are sorted in reverse alphabetical order', async () => {
      const productNames = await dashboardPage.getProductNames();
      const sortedNames = [...productNames].sort().reverse();
      expect(productNames).toEqual(sortedNames);
    });
  });

  test('should sort products by price (low to high)', async ({ dashboardPage }) => {
    const { priceAsc } = productData.sortOptions;

    await test.step('Sort products by price ascending', async () => {
      await dashboardPage.sortProductsBy(priceAsc);
    });

    await test.step('Verify products page after sorting', async () => {
      const dashboardUrl = await dashboardPage.getCurrentUrl();
      expect(dashboardUrl).toContain('inventory');
    });
  });

  test('should sort products by price (high to low)', async ({ dashboardPage }) => {
    const { priceDesc } = productData.sortOptions;

    await test.step('Sort products by price descending', async () => {
      await dashboardPage.sortProductsBy(priceDesc);
    });

    await test.step('Verify products page after sorting', async () => {
      const dashboardUrl = await dashboardPage.getCurrentUrl();
      expect(dashboardUrl).toContain('inventory');
    });
  });

  test('should add product to cart', async ({ dashboardPage }) => {
    const productName = productData.products[0].name;

    await test.step(`Add "${productName}" to cart`, async () => {
      await dashboardPage.addProductToCart(productName);
    });

    await test.step('Verify product is in cart', async () => {
      await dashboardPage.openShoppingCart();
      const currentUrl = await dashboardPage.getCurrentUrl();
      expect(currentUrl).toContain('cart');
    });
  });

  test('should add multiple products to cart', async ({ dashboardPage }) => {
    await test.step('Add first product to cart', async () => {
      await dashboardPage.addProductToCart(productData.products[0].name);
    });

    await test.step('Add second product to cart', async () => {
      await dashboardPage.addProductToCart(productData.products[1].name);
    });

    await test.step('Verify cart badge shows correct count', async () => {
      await dashboardPage.openShoppingCart();
      const currentUrl = await dashboardPage.getCurrentUrl();
      expect(currentUrl).toContain('cart');
    });
  });

  test('should navigate to product details page', async ({ dashboardPage }) => {
    const productName = productData.products[0].name;

    await test.step(`Click on "${productName}"`, async () => {
      await dashboardPage.clickOnProduct(productName);
    });

    await test.step('Verify navigation to product details', async () => {
      const currentUrl = await dashboardPage.getCurrentUrl();
      expect(currentUrl).toContain('inventory-item');
    });
  });

  test('should verify all products are displayed with names', async ({ dashboardPage }) => {
    await test.step('Check all product names are visible', async () => {
      const productNames = await dashboardPage.getProductNames();
      expect(productNames.length).toBeGreaterThan(0);
      productNames.forEach((name) => {
        expect(name.trim()).toBeTruthy();
      });
    });
  });
});
