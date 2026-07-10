Feature: Dynamic Controls

  Scenario: Verify that input field can be enabled
    Given User open the "Base" page
    Then User navigates to the "Dynamic Controls" page
    When User clicks the "Enable" button
    When User enters "text" into the input field
    Then User sees the "text" in the input field
