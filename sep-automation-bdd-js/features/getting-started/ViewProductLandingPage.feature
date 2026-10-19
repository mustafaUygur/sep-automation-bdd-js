@sep07
Feature: View Product Landing Page

    As a customer, I should be able to see the product landing page.

    #* AC1: The system displays the text "Cydeo Secure Checkout".
    #* AC2: The system should display the program name.
    #* AC3: Users should see a footer on the left side of the page that includes by order: 
    #*      logo, Terms and Conditions, Privacy Policy, Disclaimer, Cookie Policy
    
    #* AC4: The system displays "Need help? Contact us at enrollment@cydeo.com" in the footer on the right.
    Background:
        Given user is on the enrollment page

    @sep07-1
    Scenario: Display the Cydeo Secure Checkout title
        Then the Cydeo Secure Checkout title is displayed

    @sep07-2
    Scenario: Display the program name
        Then the program name is displayed

    @sep07-3
    Scenario: Display the footer logo and links in the required order
        Then the footer logo and links are displayed in the required order

    @sep07-4
    Scenario: Display the support contact in the footer
        Then the footer displays the support contact
