import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import DynamicControlsPage from '../pages/DynamicControlsPage.js';

When('User clicks the {string} button', async function (button) {
  const dynamicControlsPage = new DynamicControlsPage(this.browserWrapper.page);
  await dynamicControlsPage.clickEnableButton();
});

When('User enters {string} into the input field', async function (text) {
  const dynamicControlsPage = new DynamicControlsPage(this.browserWrapper.page);
  const isInputFieldEnabled = await dynamicControlsPage.isInputFieldEnabled();
  if (isInputFieldEnabled) {
    await dynamicControlsPage.inputTextIntoInputField(text);
  }
});

Then('User sees the {string} in the input field', async function (expectedText) {
  const dynamicControlsPage = new DynamicControlsPage(this.browserWrapper.page);
  const actual = await dynamicControlsPage.getValueFromInputField();
  expect(actual).toContain(expectedText);
});