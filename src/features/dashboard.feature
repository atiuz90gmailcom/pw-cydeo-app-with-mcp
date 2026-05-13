Feature: Dashboard

  @dashboard
  Scenario: Main navigation in English on dashboard
    Given I open the login page
    When I sign in with email "admin@devschool.ai" and password "admin"
    And I open the dashboard page
    When I switch the interface to English
    Then I should see the following main navigation links:
      | Dashboard       |
      | Courses         |
      | Interview Q&A   |
      | Automation Lab  |
      | AI Mentor       |
      | Settings        |
