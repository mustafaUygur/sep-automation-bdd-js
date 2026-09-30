import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { startApplicationPage, page } from "../../globalPagesSetup.js";
import { productInfo } from "../../utilities/qa-data-reader.js";

Given("program start dates should be displayed", async function () {});

Given("refund policy details should be displayed", async function () {});

When(
  "user navigates to Step {int} of the Test Automation with Selenium Program",
  async function (int) {},
);

Then("displayed program start date should be accurate", async function () {});

Then(
  "displayed refund policy details should be accurate",
  async function () {},
);