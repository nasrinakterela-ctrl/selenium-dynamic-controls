# Selenium Dynamic Controls Automation

## Project Overview
This project contains automated test cases for the Dynamic Controls page using Selenium WebDriver and Mocha.

**Website:** https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used
- JavaScript
- Selenium WebDriver
- Mocha
- Node.js
- Google Chrome

## Test Cases

### Test 1: Remove Checkbox
- Verify checkbox is displayed.
- Click the Remove button.
- Verify the success message: "It's gone!"
- Verify the checkbox is removed from the page.

### Test 2: Enable Text Field
- Verify the text field is disabled.
- Click the Enable button.
- Wait until the text field is enabled.
- Enter a name.
- Verify the entered value.
- Verify the success message: "It's enabled!"

## How to Run

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

## Test Results

Both test cases passed successfully.

**Screenshot:** `screenshots/test-results.png`
