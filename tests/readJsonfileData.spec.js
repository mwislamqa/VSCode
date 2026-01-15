
 import mydata from '../e2e/qa/loginData.json' assert { type: 'json' };
 import {test } from '@playwright/test';
//const datapath = path.join(__dirname, '.../e2e/qa/loginData.json');
//const datas = JSON.parse(fs.readFileSync(datapath,'utf-8'));
//const datas = JSON.parse(fs.readFileSync(path.join(__dirname, '../e2e/qa/loginData.json'),'utf-8')); 
test('read json file data', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');
   // await page.locator('#user-name').fill(mydata.userData[0].userName);
    await page.locator(".login-box>form >div:nth-of-type(1)>input").fill(mydata.userData[0].userName);
    await page.locator('#password').fill(mydata.userData[0].password);
    await page.click('#login-button');
    await page.waitForTimeout(4000);
    await page.close();
});


