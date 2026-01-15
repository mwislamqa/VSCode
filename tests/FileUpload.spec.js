
import { test, expect } from '@playwright/test';

test('file upload test', async ({ page }) => {
    await page.goto('https://www.filemail.com/share/upload-file');
    // upload file
    const filePath = 'e2e/qa/sampleFile.txt';


    await page.goto('https://www.filemail.com/features/upload-files');
    await page.getByRole('button', { name: 'I agree' }).click();
    const file = page.getByText('Send your files & folders hereClick or Drag & Drop')
    await expect(page.locator('table')).toContainText('sample.pdf');

    await page.setInputFiles(file, filePath);
    await page.waitForTimeout(5000);

    // css selector chaining 
    //select#oldSelectMenu>option:nth-of-type(2)



});