# Triphoria QA Automation Assignment

## Repository Contents

This repository contains the complete solution for the Triphoria QA Automation Assignment.

### Part 1
- Test Design
- Bug Analysis

### Part 2
- Playwright UI Automation

---

## Project Overview

This project contains the Playwright UI automation solution along with the written QA assignment (Test Design and Bug Analysis).

---

## Tech Stack

- Playwright
- TypeScript
- Node.js

---

## Project Structure

```text
.
├── answers/
│   ├── Part1A_Test_Design.md
│   └── Part1B_Find_Bugs.md
├── tests/
│   ├── conditional-render.spec.ts
│   ├── delayed-button.spec.ts
│   ├── dynamic-ids.spec.ts
│   ├── lazy-list.spec.ts
│   └── modal-flow.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

## Installation

Install project dependencies:

```bash
npm install
```

---

## Run Tests

```bash
npx playwright test
```

---

## Browser

Tests are configured to run using **Google Chrome**.

---

## Notes

- All five Playwright test cases pass successfully.
- No hardcoded waits (`page.waitForTimeout`) are used.
- Stable Playwright locators and assertions are used throughout the test suite.

## Author

Raghavendra Kulbhushan Singh