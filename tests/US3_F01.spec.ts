import { test, expect } from '@playwright/test';
import {RestfulBookerHomePage} from '../pages/login.page';

test('Admin can log in with valid credentials', async ({ page }) => {
  const bookerhomepage = new RestfulBookerHomePage(page);
  await bookerhomepage.navigate();
 
  await page.getByRole('link', { name: 'Admin', exact: true }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('password');
  await page.getByRole('button', { name: 'Login' }).click();
 

  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

});