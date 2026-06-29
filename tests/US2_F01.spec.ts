import { test, expect } from '@playwright/test';
import {RestfulBookerHomePage} from '../pages/login.page';

test('Only available rooms are returned for a valid date range', async ({ page }) => {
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

  await page.getByRole('link', { name: 'Book now' }).nth(1).click();
  await expect(page.getByRole('heading', { name: 'Single Room' })).toBeVisible();
  await page.getByRole('button', { name: 'Reserve Now' }).click();
  await page.getByRole('textbox', { name: 'Firstname' }).click();
  await page.getByRole('textbox', { name: 'Firstname' }).fill('test');
  await page.getByRole('textbox', { name: 'Lastname' }).click();
  await page.getByRole('textbox', { name: 'Lastname' }).fill('user');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('testuser@icloud.com');
  await page.getByRole('textbox', { name: 'Phone' }).click();
  await page.getByRole('textbox', { name: 'Phone' }).fill('12345 123456');
   await page.getByRole('button', { name: 'Reserve Now' }).click();
  await page.getByRole('link', { name: 'Return home' }).click();
  await bookerhomepage.checkindatePicker.click();
  await page.getByRole('gridcell', { name: 'Choose Monday, 29 June' }).click();
  await bookerhomepage.checkoutdatePicker.click();
  await page.getByRole('gridcell', { name: 'Choose Tuesday, 30 June' }).click();
  await bookerhomepage.checkAvailability.click();
  await expect(page.getByRole('img', { name: 'Single Room' }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Single' })).toBeVisible();
  await expect(page.getByText('£100 per night')).toBeVisible();


});