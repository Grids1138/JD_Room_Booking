import { test, expect } from '@playwright/test';
import {RestfulBookerHomePage} from '../pages/login.page';

test('User can open date range picker', async ({ page }) => {
  const bookerhomepage = new RestfulBookerHomePage(page);
  await bookerhomepage.navigate();

  await bookerhomepage.checkindatePicker.click();
  await expect(page.getByRole('dialog', { name: 'Choose Date' })).toBeVisible();
  await bookerhomepage.checkoutdatePicker.click();
  await expect(page.getByRole('dialog', { name: 'Choose Date' })).toBeVisible();

});