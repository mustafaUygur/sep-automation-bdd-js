import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { startApplicationPage } from "../../globalPagesSetup.js";
import { faker } from "@faker-js/faker";

When("customer submits valid {string} personal details", async function (details) {
  if (details !== "all fields" && details !== "only required fields") {
    throw new Error(`Unsupported personal details variant: ${details}`);
  }

  await startApplicationPage.fillPersonalDetails({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email({ provider: "example.com" }),
    phoneNumber: faker.string.numeric({ length: 10 }),
  });

  if (details === "all fields") {
    await startApplicationPage.selectReferralSource("Email");
  }

  await startApplicationPage.clickNextButton();
});

Then("the payment plan step is displayed", async function () {
  await expect(startApplicationPage.paymentPlanHeading).toBeVisible();
});
