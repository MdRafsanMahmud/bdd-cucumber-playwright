@auth
Feature: Basic Authentication

  Scenario: Verify Basic Auth login with Valid Credentials
    Given User open the "Base" page
    Then User navigates to the "Basic Auth" page
    When User enters "valid" credentials
    Then User sees the "Congratulations! You must have the proper credentials." message
