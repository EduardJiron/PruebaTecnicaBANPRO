import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { getLoginRules } from "../rules/loginRules";
import * as dotenv from "dotenv";

dotenv.config();

test.describe("Pruebas Técnicas UI - Suite de Autenticación", () => {
  const testScenarios = [
    {
      id: "TC1",
      description: "Positive LogIn",
      user: "student",
      pass: "Password123",
    },
    {
      id: "TC2",
      description: "Negative username",
      user: "incorrectUser",
      pass: "Password123",
    },
    {
      id: "TC3",
      description: "Negative password",
      user: "student",
      pass: "incorrectPassword",
    },
  ];

  testScenarios.forEach(({ id, description, user, pass }) => {
    test(`${id} - ${description}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      const rules = getLoginRules(user, pass);

      await loginPage.navigate();
      await loginPage.login(user, pass);
      await expect(page).toHaveURL(new RegExp(rules.expectedUrlContains), { timeout: 10000 });

      if (rules.shouldSucceed) {
        await loginPage.verifySuccessState(rules.expectedMessage);
      } else {
        await loginPage.verifyErrorMessage(rules.expectedMessage);
      }
    });
  });
});
