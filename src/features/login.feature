Feature: DevSchool login

  @smoke
  Scenario: Admin reaches dashboard after login
    Given I open the login page
    When I sign in with email "admin@devschool.ai" and password "admin"
    Then the URL should contain "dashboard"
