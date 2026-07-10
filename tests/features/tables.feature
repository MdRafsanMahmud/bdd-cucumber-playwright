Feature: Data Tables

  Scenario: Verify that the sum of the Due column equals 251
    Given User open the "Base" page
    Then User navigates to the "Sortable Data Tables" page
    Then The sum of the Due column equals the expected value
