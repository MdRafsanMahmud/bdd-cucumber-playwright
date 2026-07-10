@alert
Feature: JavaScript Alerts

  Scenario: Verify JS Alert clicking
    Given User open the "base" page
    When User navigates to the "JavaScript Alerts" page
    Then User clicks "JS Alert" button
    And User sees "You successfully clicked an alert" text
