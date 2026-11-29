N5: REST-style API

Name: Henesty G. De Guzman  
Section: IV BSIT - A

Description

This project is a simple REST-style API for managing students using Node.js and the built-in HTTP module. It uses an array to store student data and allows users to retrieve, add, update, and delete student records. No database is used in this activity.

Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Returns all students. |
| GET | `/api/students/:id` | Returns a specific student based on ID. |
| POST | `/api/students` | Adds a new student. |
| PUT | `/api/students/:id` | Updates the information of an existing student. |
| DELETE | `/api/students/:id` | Removes a student based on ID. |

How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run `npm start`.
4. Use Postman to test the API endpoints.

Sample Data

The API starts with three sample students stored in an array.

Technologies Used

- Node.js
- JavaScript
- HTTP Module
- Postman
- JSON
