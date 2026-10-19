import { Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { leftMainPage } from "../../globalPagesSetup.js";
import { productInfo } from "../../utilities/qa-data-reader.js";

Then("the Cydeo Secure Checkout title is displayed", async function () {
  await expect(leftMainPage.cydeoImageAtLeftWindow).toBeVisible();
  await expect(leftMainPage.secureCheckout).toBeVisible();
});

Then("the program name is displayed", async function () {
  await expect(leftMainPage.programName).toBeVisible();
  await expect(leftMainPage.programName).toHaveText(productInfo.programName);
});

Then(
  "the footer logo and links are displayed in the required order",
  async function () {
    await expect(leftMainPage.cydeoImageAtLeftWindow).toBeVisible();
    await expect(leftMainPage.footerElements).toHaveText([
      /^Terms and conditions$/i,
      /^Privacy Policy$/i,
      /^Disclaimer$/i,
      /^Cookie Policy$/i,
    ]);
  }
);

Then("the footer displays the support contact", async function () {
  await expect(leftMainPage.supportContact).toBeVisible();
});
