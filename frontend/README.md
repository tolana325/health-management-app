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

## External Dependencies

This project relies on the following external dependencies:

React
https://react.dev

Used to build the user interface.

Vite
https://vitejs.dev

Used as the frontend build tool and development server.

Vitest
https://vitest.dev

Used for frontend unit testing and coverage reporting.

ESLint
https://eslint.org

Used for static code analysis and linting.

## Usage

This application is used to manage patients and their encounters through a web interface.

After starting the backend and frontend servers, users can:

view the list of patients

create and edit patient records

create, view, edit, and delete encounters associated with patients

The application is accessed in a browser and interacts with the backend API to perform all operations.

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




