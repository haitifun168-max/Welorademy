import { test, expect } from '@playwright/test';

test.describe('E2E Test: Accessing Legacy Sub-features (Lá chắn lạm phát, Kế hoạch hưu trí, Di sản & Giáo dục)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('1. Should navigate to "Lá chắn lạm phát" (Inflation Shield) via Node & Subnav', async ({ page }) => {
    // Navigate via Sidebar submenu
    await page.click('button:has-text("Bền Vững & Di Sản")');
    await page.click('button:has-text("Lá chắn lạm phát")');

    // Verify Legacy Screen title and Inflation Shield tab active
    await expect(page.locator('h2')).toContainText('Bền Vững & Di Sản Tài Chính');
    await expect(page.locator('button:has-text("Lá Chắn Lạm Phát")')).toHaveClass(/bg-\[#184e5e\]/);

    // Verify Inflation Analysis card content
    await expect(page.locator('h3:has-text("Phân Tích Chống Lạm Phát")')).toBeVisible();
    await expect(page.locator('text=Bất Động Sản Dòng Tiền')).toBeVisible();
    await expect(page.locator('text=Vàng & Kim Loại Quý')).toBeVisible();
  });

  test('2. Should navigate to "Kế hoạch hưu trí" (Retirement / Annuity) via Subnav', async ({ page }) => {
    // Navigate to Legacy screen
    await page.click('button:has-text("Bền Vững & Di Sản")');
    await page.click('button:has-text("Kế hoạch hưu trí")');

    // Verify Annuity Plan Card
    await expect(page.locator('h3:has-text("Kế Hoạch Niên Kim Hưu Trí")')).toBeVisible();
    await expect(page.locator('text=Dòng Tiền Hưu Trí Dự Kiến')).toBeVisible();
  });

  test('3. Should navigate to "Di sản & Giáo dục" (Legacy & Education) via Subnav', async ({ page }) => {
    // Navigate to Legacy screen
    await page.click('button:has-text("Bền Vững & Di Sản")');
    await page.click('button:has-text("Di sản & Giáo dục")');

    // Verify Education & Estate Plan Card
    await expect(page.locator('h3:has-text("Quỹ Giáo Dục & Kế Hoạch Di Sản")')).toBeVisible();
    await expect(page.locator('text=Quỹ Giáo Dục')).toBeVisible();
    await expect(page.locator('text=Hoàn Thành Kế Hoạch Di Sản')).toBeVisible();
  });

  test('4. Should navigate directly from Financial Tree Nodes', async ({ page }) => {
    // Click on node "Lá chắn lạm phát" on the Overview tree
    await page.click('text=Lá chắn lạm phát');
    
    // Open Node Detail Modal and click "Xem màn hình chuyên sâu"
    await expect(page.locator('text=Chi tiết Nút Tri Thức')).toBeVisible();
    await page.click('button:has-text("Xem màn hình chuyên sâu")');

    // Should direct to Legacy screen with Inflation tab selected
    await expect(page.locator('h2')).toContainText('Bền Vững & Di Sản Tài Chính');
    await expect(page.locator('h3:has-text("Phân Tích Chống Lạm Phát")')).toBeVisible();
  });
});
