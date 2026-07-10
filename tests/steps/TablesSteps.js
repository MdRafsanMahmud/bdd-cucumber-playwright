import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import TablesPage from '../pages/TablesPage.js';
import { testData } from '#framework/utils/ConfigReader.js';

Then('The sum of the Due column equals the expected value', async function () {
  const tablesPage = new TablesPage(this.browserWrapper.page);
  await tablesPage.waitForPageToLoad();
  const values = await tablesPage.getDueColumnValues();
  const sum = values.reduce((acc, val) => acc + parseFloat(val.replace('$', '')), 0);
  expect(sum).toBe(testData.expectedDueColumnSum);
});
