# Sauce Demo Cypress Automation
This project contains Cypress end-to-end tests for the [Sauce Demo](https://www.saucedemo.com/) e-commerce website.

## Tests Covered
- Successful login
- Invalid login (error message validation)
- Product listing after login
- Add product to cart
- Navigate to cart page
- Remove item from cart

## Tech Stack
- Cypress
- JavaScript

## How to Run
```bash
npm install
npx cypress open

## Project Structure
saucedemo-cypress-automation/
├── cypress/
│   └── e2e/
│       └── login.cy.js
├── cypress.config.js
├── package.json
└── README.md