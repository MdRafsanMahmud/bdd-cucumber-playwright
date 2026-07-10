import { Given, Then } from '@cucumber/cucumber';
import { settings } from '#framework/utils/ConfigReader.js';
import MainPage from '../pages/MainPage.js';

Given('User open the {string} page', async function (linkName) {
    if (linkName.toLowerCase() === 'base') {
        await this.browserWrapper.page.waitForLoadState('domcontentloaded');
        return;
    }
    const mainPage = new MainPage(this.browserWrapper.page);
    await mainPage.clickNavigationLink(linkName);
});

Then('User navigates to the {string} page', async function (linkName) {
    const mainPage = new MainPage(this.browserWrapper.page);
    await mainPage.clickNavigationLink(linkName);
});