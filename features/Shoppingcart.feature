Feature: ShoppingCart

Scenario Outline: Verify login details and user able to add product to cart
Given User with valid "<username>" and "<password>"
When user select product "<product1>" and "<product2>" click on cart
And user verify product in cart details page and click on checkout
#  Then verify username and place the order

Examples: 
|username|password|product1|product2|
        |aaishwaryam92@gmail.com|Aishwarya@92|ZARA COAT 3|ADIDAS ORIGINAL|
