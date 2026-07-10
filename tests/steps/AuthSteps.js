import { expect } from '@playwright/test';
import { When, Then } from '@cucumber/cucumber';
import BasicAuth from '../pages/BasicAuth.js';
import { testData } from '#framework/utils/ConfigReader.js';

When('User enters {string} credentials', async function (credType) {
  // Retrieve credentials from test data configuration
  const { basicAuthCredentials } = testData;
  const { username, password } = basicAuthCredentials;
  // Apply HTTP credentials to the current browser context  
  await this.browserWrapper.page.context().setHTTPCredentials({ username, password });
  // Reload the page to trigger authentication with the provided credentials
  await this.browserWrapper.page.reload();
});

Then('User sees the {string} message', async function (expectedMessage) {
  const basicAuthPage = new BasicAuth(this.browserWrapper.page);
  const actual = await basicAuthPage.getSuccessMessage();
  expect(actual).toContain(expectedMessage);
});


    

