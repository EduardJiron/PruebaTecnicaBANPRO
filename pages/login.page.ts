import {Page, Locator, expect} from '@playwright/test'

export class LoginPage{
    private page:Page;
    //Selectores
    private usernameInput:Locator;
    private passwordInput:Locator;
    private submitButton:Locator;
    private successHeader:Locator;
    private errorMessage:Locator;
    private logoutButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.usernameInput=page.locator('#username');
        this.passwordInput=page.locator('#password');
        this.submitButton=page.locator('#submit');
        this.errorMessage=page.locator('#error');
        this.successHeader = page.locator('h1.post-title');
        this.logoutButton = page.getByRole('link', { name: /log out/i });
    }
    async navigate() {
    const url = process.env.BASE_URI;
    if (!url) throw new Error('BASE_URL no está definida en las variables de entorno.');
    await this.page.goto(url);
  }
  async login(username?: string, password?: string) {
    if (username !== undefined) await this.usernameInput.fill(username);
    if (password !== undefined) await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
  async verifyErrorMessage(expectedText: string) {
    await this.errorMessage.waitFor({state:'visible',timeout:10000});
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }
  async verifySuccessState(expectedText: string) {
    await expect(this.successHeader).toBeVisible();
    await expect(this.successHeader).toContainText(expectedText);
    await expect(this.logoutButton).toBeVisible();
  }
}




