Feature: ShoppingCart

Scenario Outline: Verify login details and user able to add product to cart
Given User with valid "<username>" and "<password>"
When user select product "<product>" and  click on cart
# Then product added to cart
# When user verify cart details and click on checkout
#  Then verify username and place the order

Examples: 
|username|password|product|
        |aaishwaryam92@gmail.com|Aishwarya@92|ZARA COAT 3|
