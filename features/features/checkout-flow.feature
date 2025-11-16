Feature: E-commerce Checkout Flow on Demoblaze

  Scenario: Successful checkout with valid user
    Given I open the Product Store website
    When I login with valid credentials
    And I select the "Samsung galaxy s6" product
    And I add it to the cart
    And I place the order with valid details
    Then I should see a "Thank you for your purchase!" message