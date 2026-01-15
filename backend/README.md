# Final Health Backend API

This is my Spring Boot REST API for a healthcare application.
The backend manages Patients and Encounters and provides REST endpoint create, read, update, and
delete data.

---

## Description

The backend is built using a standard Spring Boot layered architecture.

- Entities – Patient, Encounter
- Repositories – database access using Spring Data JPA
- Services – business logic and validation
- Controllers – REST API endpoints

Main features:

- PostgreSQL database
- Jakarta Bean Validation
- One-to-Many relationship (Patient → Encounters)
- Unit tests for service layer
- Integration tests for controllers using MockMvc
- Sample data loaded automatically with DataLoader

---

## Prerequisites

To run this backend, I used:

- Java 24
- Maven
- PostgreSQL
- IntelliJ IDEA
- Postman (for API testing)

---

## Database Configuration

Database settings are defined in application.yml.

| Setting     | Value                                     |
|-------------|-------------------------------------------|
| Server Port | 8080                                      |
| Database    | PostgreSQL                                |
| DB URL      | jdbc:postgresql://localhost:5432/postgres |
| Username    | postgres                                  |
| Password    | root                                      |
| DB Port     | 5432                                      |

---

## Entities

### Patient

| Field     | Type    | Notes               |
|-----------|---------|---------------------|
| id        | Long    | Primary key         |
| firstName | String  | Required            |
| lastName  | String  | Required            |
| ssn       | String  | Format: 000-00-0000 |
| email     | String  | Unique, valid email |
| street    | String  | Required            |
| city      | String  | Required            |
| state     | String  | 2-letter code       |
| zipCode   | String  | US ZIP format       |
| age       | Integer | >= 0                |
| height    | Integer | Positive            |
| weight    | Integer | Positive            |
| insurance | String  | Required            |
| gender    | String  | Required            |

---

### Encounter

| Field          | Type    | Notes                    |
|----------------|---------|--------------------------|
| id             | Long    | Primary key              |
| notes          | String  | Optional                 |
| visitCode      | String  | Pattern: A1B 2C3         |
| provider       | String  | Required                 |
| billingCode    | String  | Pattern: 000.000.000-00  |
| icd10          | String  | Pattern: A00             |
| totalCost      | Double  | Positive                 |
| copay          | Double  | >= 0                     |
| chiefComplaint | String  | Required                 |
| pulse          | Integer | Positive                 |
| systolic       | Integer | Positive                 |
| diastolic      | Integer | Positive                 |
| date           | String  | Format: YYYY-MM-DD       |
| patient        | Patient | Many-to-One relationship |

---

## Usage

### Run the Application

Open the backend project in IntelliJ IDEA and run the main Spring Boot application.

The server starts at:
http://localhost:8080

---

## Sample Data

Sample patients and encounters are added when the application starts
using a DataLoader class.

This data was manually created and is used for testing the API.

---

## API Endpoints

### Patients

| Method | Endpoint       | Description                           |
|--------|----------------|---------------------------------------|
| GET    | /patients      | Get all patients                      |
| GET    | /patients/{id} | Get patient by id                     |
| POST   | /patients      | Create new patient                    |
| PUT    | /patients/{id} | Update patient                        |
| DELETE | /patients/{id} | Delete patient if no encounters exist |

---

### Encounters

| Method | Endpoint                                       | Description                    |
|--------|------------------------------------------------|--------------------------------|
| GET    | /patients/{patientId}/encounters               | Get all encounters for patient |
| GET    | /patients/{patientId}/encounters/{encounterId} | Get encounter by id            |
| POST   | /patients/{patientId}/encounters               | Create encounter               |
| PUT    | /patients/{patientId}/encounters/{encounterId} | Update encounter               |

---

## Testing

### Unit Tests with Coverage

Unit tests are located in:

src/test/java/edu/mtc/finalhealth/services

To run unit tests with coverage in IntelliJ IDEA:

1. Open the backend project in IntelliJ IDEA.
2. Right-click on the service test package.
3. Select "Run Tests with Coverage".

Service layer test coverage is above 80 percent.

---

### Integration Tests

Integration tests are located in:

src/test/java/edu/mtc/finalhealth/controllers

Integration tests cover all successful (2XX) scenarios,
including request payload, content type, and status codes.

Integration tests also verify error (4XX) scenarios such as
400 Bad Request, 404 Not Found, and 409 Conflict.

---

## Logs

The application uses Spring Boot default logging.

Log files are generated locally during runtime and are excluded
from version control using .gitignore.

---

## Code Style and Linting

The backend follows standard Spring Boot and Java coding conventions.

No additional linting tools are required.
Code formatting and inspections were handled using IntelliJ IDEA
default Java inspections.

---

## Code Documentation

All service and controller classes include Javadoc comments
describing their purpose and logic.

This helps keep the code readable and easier to maintain.

---

## Code Quality and Linting

The backend code follows standard Java and Spring Boot coding conventions.
Code formatting and inspections were performed using IntelliJ IDEA.

To lint and inspect the backend code:

1. Open the backend project in IntelliJ IDEA.
2. Use `Code → Reformat Code` to apply consistent formatting.
3. Use `Code → Inspect Code` to run static code analysis and identify potential issues.

All identified critical issues were reviewed and addressed.
