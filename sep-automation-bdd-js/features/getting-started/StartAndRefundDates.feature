@sep11
Feature: Program start dates and Refund dates

    As a customer, I want to see the program start dates and refund policy details before enrolling
    so that I can make informed decisions.

    #* AC1: Program Start date and refund dates must be displayed in Step 1 in Test Automation with Selenium Program.

    #TODO: Create scenarios that cover all the acceptance criteria

    Background:
        Given user is on the enrollment page


        Scenario:  Verify program start dates and refund policy details are displayed
            
            Given program start dates should be displayed
            And refund policy details should be displayed

            Scenario: Verify program start dates and refund policy details are accurate
            When user navigates to Step 1 of the Test Automation with Selenium Program
            Then displayed program start date should be accurate
            And displayed refund policy details should be accurate  


