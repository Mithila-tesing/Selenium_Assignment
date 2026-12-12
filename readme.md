# Selenium Assignment

## Project Overview
This project contains two automated test cases using Selenium WebDriver with JavaScript (Node.js).

**Website:** https://the-internet.herokuapp.com/dynamic_controls

## Test Cases

### Test 1: Remove the Checkbox
- Open the Dynamic Controls page.
- Click the Remove button.
- Verify that the message "It's gone!" appears.
- Verify that the checkbox is removed from the page.

### Test 2: Enable the Text Field
- Open a fresh browser session.
- Verify that the text field is initially disabled.
- Click the Enable button.
- Wait until the text field becomes enabled.
- Enter the name "Mithila".
- Verify that the entered name is correct.
- Verify that the message "It's enabled!" appears.

## Technologies Used
- JavaScript
- Node.js
- Selenium WebDriver
- Google Chrome
- ChromeDriver / Selenium Manager

## Installation

Clone the repository:

```bash
git clone https://github.com/Mithila-tesing/Selenium_Assignment
```

Navigate to the project folder:

```bash
cd Selenium_assignment
```

Install dependencies:

```bash
npm install
```

## Execute Tests

Run Test 1:

```bash
node remove_the_checkbox.js
```

Run Test 2:

```bash
node enable_textfield.js
```

## Automation Rules
- Explicit waits are used.
- No driver.sleep() is used.
- Each test starts with a fresh browser session.
- Assertions are used to validate expected results.

## Test Execution Screenshot

![Both Selenium tests passed]!(./screenshots/test-passed.png)

## Author
Mithila