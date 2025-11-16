import { setWorldConstructor, IWorldOptions } from '@cucumber/cucumber';
import { Browser, Page, chromium } from 'playwright';

export class CustomWorld {
  
  browser!: Browser;
  page!: Page;

  constructor(options: IWorldOptions) {}

  async init() {

    this.browser = await chromium.launch({ headless: true });
    this.page = await this.browser.newPage();
  }

  async close() {

    await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
