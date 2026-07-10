import BasePage from "#framework/ui/page/BasePage.js";
import { Label } from '#framework/ui/elements/index.js';

export default class MainPage extends BasePage {
  constructor(page) {
    super(new Label(page.getByRole('heading', { name: 'UI Test AutomationPlayground', level: 1 }), 'Main Page'));
    this.page = page; // store page reference for later use
    this.navigationLink = (text) => new Label(page.locator(`//*[text()="${text}"]`), `Navigation link: ${text}`);
    this.textInputLink = new Label(page.getByRole('link', { name: 'Text Input' }), 'Text Input');
  }

  async clickNavigationLink(navigationText) {
    await this.navigationLink(navigationText).click();
  }

  async goToTextInputPage() {
    await this.textInputLink.click();
  }
}
