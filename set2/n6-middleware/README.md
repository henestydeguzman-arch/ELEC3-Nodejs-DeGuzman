N6: Middleware and API Testing

Name: Henesty G. De Guzman  
Section: IV BSIT - A

Description

This project is an updated version of my N5 REST-style API. I added two middleware functions using Node.js. The first one logs the HTTP method, URL, and date and time of each request in the terminal, while the second one sets the Content-Type header to application/json. The API still allows users to view, add, update, and delete student records.

Middleware

- Logger Middleware – Displays the HTTP method, URL, and date and time of every incoming request in the terminal.
- JSON Middleware – Sets the Content-Type header to application/json for the API responses.

Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Displays all students. |
| GET | `/api/students/:id` | Displays a specific student using their ID. |
| POST | `/api/students` | Adds a new student. |
| PUT | `/api/students/:id` | Updates a student's information. |
| DELETE | `/api/students/:id` | Deletes a student using their ID. |

How to Run

1. Open the project folder in VS Code.
2. Open the terminal.
3. Run `npm start`.
4. Use Postman to test the API.