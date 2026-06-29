import { test, expect } from '@playwright/test';
import {RestfulBookerHomePage} from '../pages/login.page';

test('Availability Checker is visible on landing screen', async ({ page }) => {
  const bookerhomepage = new RestfulBookerHomePage(page);
  await bookerhomepage.navigate();
  await expect(bookerhomepage.checkin).toBeVisible();
  await expect(bookerhomepage.checkout).toBeVisible();

});