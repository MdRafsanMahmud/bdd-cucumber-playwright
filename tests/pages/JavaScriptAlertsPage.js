import BasePage from "#framework/ui/page/BasePage.js";
import { Button, Label } from '#framework/ui/elements/index.js';

export default class JavaScriptAlertsPage extends BasePage {
  constructor(page) {
    super(new Label(page.getByText('JavaScript Alerts'), 'JavaScript Alerts page unique element'), 'JavaScript Alerts Page');
    this.page = page;
    this.forJSAlertButton = new Button(page.locator('[onclick="jsAlert()"]'), 'Click for JS Alert Button');
    this.forJSConfirmButton = new Button(page.locator('[onclick="jsConfirm()"]'), 'Click for JS Confirm Button');
    this.result = new Label(page.locator('#result'), 'Success message');
  }

  async clickForJSAlertButton() {
    await this.forJSAlertButton.click();
  }

  async getResultText() {
    return await this.result.getText();
  }
}
