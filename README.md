# 🎭 BDD Cucumber Playwright Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-Enabled-green?logo=playwright)](https://playwright.dev/)
[![Cucumber](https://img.shields.io/badge/Cucumber-BDD-brightgreen?logo=cucumber)](https://cucumber.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

An enterprise-grade, scalable, and highly maintainable test automation framework built with **Playwright**, **Cucumber (BDD)**, and **JavaScript**. Designed to ensure software quality through strict test isolation, custom browser wrappers, and an intuitive Page Object Model (POM) architecture.

## 🌟 Architecture & Design Patterns
This framework was engineered with best practices in mind to support large-scale test suites:
- **Behavior-Driven Development (BDD):** Utilizes Cucumber to bridge the gap between technical and non-technical stakeholders with readable `.feature` files.
- **Page Object Model (POM):** Encapsulates UI interactions within dedicated page classes, promoting code reusability and reducing maintenance overhead.
- **Custom Element Wrappers:** Standardized classes (`Button`, `TextBox`, `Label`) that encapsulate smart waits, dynamic element resolution, and automated logging.
- **Fixture-based Test Isolation:** Guarantees that every scenario executes in a completely pristine browser context, eliminating state pollution and flaky tests.

## 🚀 Key Features
- **Cross-Browser Execution:** Native support for fast, reliable execution across Chromium, Firefox, and WebKit.
- **Smart Waits & Auto-Retries:** Built-in mechanisms to handle asynchronous web applications seamlessly without hardcoded sleeps.
- **Centralized Configuration:** Environment-agnostic design managed via central configuration (`settings.json`, `playwright.config.js`).
- **Comprehensive Reporting:** Ready to be integrated with robust reporting tools (like Allure) for clear visibility into test execution results.

## 🛠️ Tech Stack
- **Core:** JavaScript (ES6+), Node.js
- **Automation Engine:** Playwright
- **Test Runner / BDD:** Cucumber.js
- **Design Patterns:** Page Object Model (POM), Singleton, Facade (Browser Wrapper)

## 🛠️ Report
<img width="1919" height="1005" alt="image" src="https://github.com/user-attachments/assets/1dce38ef-7c6d-40b4-888b-ae486c7a3e1b" />
<img width="1919" height="999" alt="image" src="https://github.com/user-attachments/assets/d991d87d-9807-488a-97d2-dac3e9ac975a" />
<img width="1919" height="997" alt="image" src="https://github.com/user-attachments/assets/60b6deee-d9a5-43c6-8fb4-4c446271f705" />



---

## 📥 Getting Started

### Prerequisites
- **Node.js**: Version 18.x or higher
- **NPM**: (bundled with Node.js)
- **IDE**: Visual Studio Code (recommended)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MdRafsanMahmud/bdd-cucumber-playwright.git
   cd bdd-cucumber-playwright
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## 🎯 Executing Tests

To run the BDD test suite (depending on your `package.json` scripts):
```bash
npm test
```
*(Check the `package.json` file for other customized run scripts)*

---

## 🏗️ Project Structure

The repository is modularly structured, separating core framework logic from test specifications to ensure scalability.

```text
bdd-cucumber-playwright/
├── framework/                 # Core Framework Engine
│   ├── config/                # Environment & Test Data Configurations
│   ├── ui/
│   │   ├── browser/           # Custom Browser/Context Management
│   │   ├── elements/          # Reusable UI Element Wrappers (Button, TextBox, etc.)
│   │   ├── fixtures/          # Test-Scoped Fixture injections
│   │   └── pages/             # Base Page Object definitions
│   └── utils/                 # Helpers (ConfigReader, locators, etc.)
├── tests/                     # Test Implementation
│   ├── features/              # Cucumber BDD .feature files
│   ├── pages/                 # Application-specific Page Objects
│   └── steps/                 # Step Definitions mapping to feature files
├── package.json               # Dependencies and executable scripts
└── cucumber.js                # Cucumber configuration
```

## 👨‍💻 Author
**Md. Rafsan Mahmud**  
Passionate Quality Assurance & Test Automation Engineer  
[Linkedin Profile](https://www.linkedin.com/in/mdrafsanmahmud/)
---
*If you find this repository helpful, feel free to give it a ⭐!*
