import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import JavaScriptAlertsPage from '../pages/JavaScriptAlertsPage.js';

// To implement

Then('User clicks {string} button', async function (buttonName) {
    const javaScriptAlertsPage = new JavaScriptAlertsPage(this.browserWrapper.page);
    await javaScriptAlertsPage.clickForJSAlertButton();
});

Then('User sees {string} text', async function (expected) {
    const javaScriptAlertsPage = new JavaScriptAlertsPage(this.browserWrapper.page);
    expect(await javaScriptAlertsPage.result.getText()).toContain(expected);
});
