# Final Health Project – Frontend

## Description
This frontend application is part of the Final Health Project.
It provides a user interface for managing patients and their encounters.

The application allows users to:
- view patients
- create and edit patients
- view and manage encounters

## Technologies Used
- React
- Vite
- JavaScript
- CSS
- Vitest

## Prerequisites
- Node.js 
- npm

## Installation
`Run npm install` inside the frontend directory.

## Running the Application
Run `npm run dev` and open http://localhost:5173 in the browser.

## Validation
Encounter form validation logic is implemented in a single reusable function
located in src/utils/encounterValidation.js.

## Testing
Frontend unit tests are written using Vitest.
Testing focuses on encounter validation logic only.

To run tests, execute `npm run test`.

Frontend unit test coverage was measured using Vitest.
Encounter validation logic has 100% line coverage.


## Linting and Code Quality

ESLint is used in this project to perform static code analysis and help maintain consistent code quality across the frontend application.

ESLint was installed and configured for a React-based project and integrated using an npm script.

To install ESLint, run:

`npm install --save-dev eslint`

To run ESLint and analyze the codebase, use the following command:

`npm run lint`

This command checks all JavaScript and JSX files in the project and reports any syntax or code quality issues.




