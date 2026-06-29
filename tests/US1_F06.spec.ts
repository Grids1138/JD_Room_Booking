import { test, expect } from '@playwright/test';
import {RestfulBookerHomePage} from '../pages/login.page';

test('Room available for a valid date range', async ({ page }) => {
  const bookerhomepage = new RestfulBookerHomePage(page);
  await bookerhomepage.navigate();

  await bookerhomepage.checkindatePicker.click();
  await page.getByRole('gridcell', { name: 'Choose Monday, 29 June' }).click();
  await bookerhomepage.checkoutdatePicker.click();
  await page.getByRole('gridcell', { name: 'Choose Tuesday, 30 June' }).click();
  await bookerhomepage.checkAvailability.click();
  await expect(page.getByRole('img', { name: 'Single Room' }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Single' })).toBeVisible();
  await expect(page.getByText('£100 per night')).toBeVisible();


});