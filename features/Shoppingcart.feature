Feature: ShoppingCart

Scenario Outline: Verify login details and user able to add product to cart
Given User "<userKey>" logs in with valid credentials
When user select products "<productKey>" and click on cart
And user verify product in cart details page and click on checkout
And verify username and payment details and place the order

Examples:
|userKey|productKey|
|validUser|default|
