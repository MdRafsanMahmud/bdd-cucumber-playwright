import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import FileDownloadPage from '../pages/FileDownloadPage.js';
import FileUploaderPage from '../pages/FileUploaderPages/FileUploaderPage.js';
import UploadedFilesPage from '../pages/FileUploaderPages/UploadedFilesPage.js';
import { testData, settings } from '#framework/utils/ConfigReader.js';
import path from 'path';
import fs from 'fs';

When('User uploads the file', async function () {
  const fileUploaderPage = new FileUploaderPage(this.browserWrapper.page);
  await fileUploaderPage.uploadFile(testData.fileForUpload);
});

Then('User sees the uploaded file name', async function () {
  const uploadedFilesPage = new UploadedFilesPage(this.browserWrapper.page);
  const expectedFileName = path.basename(testData.fileForUpload);
  const actualFileName = await uploadedFilesPage.getUploadedFileName();
  expect(actualFileName).toEqual(expectedFileName);
});

Then('User sees the {string} file label on the download page', async function (fileName) {
  const fileDownloadPage = new FileDownloadPage(this.browserWrapper.page);
  await fileDownloadPage.waitForPageToLoad();
  const actualFileName = await fileDownloadPage.getFileLabel(fileName);
  expect(actualFileName).toEqual(fileName);
});

When('User downloads the {string} file', async function (fileName) {
  const fileDownloadPage = new FileDownloadPage(this.browserWrapper.page);
  const [download] = await Promise.all([
    this.browserWrapper.page.waitForEvent('download'),
    fileDownloadPage.clickDownloadFile(fileName),
  ]);
  const downloadDir = path.resolve(settings.downloadDir);
  fs.mkdirSync(downloadDir, { recursive: true });
  this.downloadedFilePath = path.join(downloadDir, download.suggestedFilename());
  await download.saveAs(this.downloadedFilePath);
});

Then('The downloaded file exists', async function () {
  expect(fs.existsSync(this.downloadedFilePath)).toBe(true);
});
