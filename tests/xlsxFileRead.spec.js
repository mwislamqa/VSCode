import { test, expect } from '@playwright/test';
import xlsx from 'xlsx';
import path from 'path';
import fs from 'fs';

//const dataFilePath = path.join('../e2e/qa/playwrightData.xlsx');


test('runs first', async ({ page }) => {

    //read the excel file
    const workbook = xlsx.readFile('C:\\Users\\mwisl\\OneDrive\\Documents\\playwrightData.xlsx');
    //fetch the perticute sheet.
    const worksheet = workbook.Sheets['Sheet1'];

    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);

    for (let i = 2; i <= 2; i++) {

        const userName = String(worksheet[`A${i}`]?.v ?? "");
        const password = String(worksheet[`B${i}`]?.v ?? "");

        if (!userName || !password) continue;

        await page.locator("#user-name").clear();
        await page.locator("#user-name").fill(userName);
        await page.locator("#password").clear();
        await page.locator("#password").fill(password);
        await page.locator("#login-button").click();
        await expect(page).toHaveURL(/inventory/);
        console.log(`UserName: ${userName}, Password: ${password}`);

    }
    await page.close();
});


test('runs seceond', async ({ page }) => {
    
    const file = fs.readFileSync('../e2e/qa/playwrightData.xlsx');

    const workbook = xlsx.readFile(file, { type: 'buffer' });
    const worksheet = workbook.Sheets['Sheet1'];

    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);

    const userName = String(worksheet[`A${i}`]?.v ?? "");
    const password = String(worksheet[`B${i}`]?.v ?? "");

    await page.locator("#user-name").clear();
    await page.locator("#user-name").fill(userName);
    await page.locator("#password").clear();
    await page.locator("#password").fill(dataFilePath.password);
    await page.locator("#login-button").click();
    await expect(page).toHaveURL(/inventory/);
    console.log(`UserName: ${userName}, Password: ${password}`);
    await page.close();
});