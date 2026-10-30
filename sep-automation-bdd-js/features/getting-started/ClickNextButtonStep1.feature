@sep19
Feature: Click on the next button on step 1

    As a customer, I should be able to click on the next button on step 1 when I give valid information.

    #* AC1: The next button should take customers to step 2 when given valid information.
    #*              a. Test by providing all fields
    #*              b. Test by providing only the required fields
    

    Background:
        Given user is on the enrollment page

    @sep19-1
    Scenario Outline: Customer can continue with valid personal details
        When customer submits valid "<details>" personal details
        Then the payment plan step is displayed

        Examples:
            | details              |
            | all fields           |
            | only required fields |