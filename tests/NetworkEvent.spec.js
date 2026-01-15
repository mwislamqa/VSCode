

import { test, expect } from '@playwright/test';


test('network event test', async ({ page }) => {
    // Listen for network requests
    // Subscribe to 'request' and 'response' events.
    page.on('request', request => console.log('>>', request.method(), request.url()));
    page.on('response', response => console.log('<<', response.status(), response.url()));
    await page.setDefaultNavigationTimeout(60000);
    page.setDefaultTimeout(60000);
    page.waitForTimeout(5000);
    page.waitForSelector('body');
    page.waitForLoadState('load');
    page.waitForLoadState('domcontentloaded');
    page.waitForLoadState('networkidle');
    page.waitForURL('**/*');
    page.waitForResponse('**/*');
    
    await page.goto('https://www.google.com');




});

// Listen for network responses