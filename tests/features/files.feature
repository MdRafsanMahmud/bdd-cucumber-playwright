Feature: File Operations

  Scenario: Verify that a file can be uploaded successfully
    Given User open the "Base" page
    Then User navigates to the "File Upload" page
    When User uploads the file
    Then User sees the uploaded file name

  Scenario: Verify that a file can be downloaded successfully
    Given User open the "Base" page
    Then User navigates to the "File Download" page
    Then User sees the "test.txt" file label on the download page
    When User downloads the "test.txt" file
    Then The downloaded file exists
