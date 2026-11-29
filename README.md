
# ELEC 3 - Node.js

## Student Information

- Name: Henesty G. De Guzman
- Section: IV-BSIT A
- Course: ELEC 3 - Node.js

## About

This repository contains my Set 1 and Set 2 activities for our self-paced learning assignment in Node.js. These activities helped me understand the basics of Node.js, such as using modules, managing files, creating servers, working with APIs, and using middleware.

## Set 1 Activities

| Activity | Description |
| --- | --- |
| [N1 - Project Setup and Package Management](set1/n1-setup/) | Setting up a Node.js project and installing npm packages. |
| [N2 - Modular Calculator](set1/n2-calculator/) | Creating a calculator using separate modules. |
| [N3 - File Manager](set1/n3-file-manager/) | Managing text files using the fs and path modules. |

## Set 2 Activities

| Activity | Description |
| --- | --- |
| [N4 - Basic HTTP Server](set2/n4-server/) | Creating a basic server with different web pages. |
| [N5 - REST-style API](set2/n5-api/) | Creating an API that manages student records. |
| [N6 - Middleware and API Testing](set2/n6-middleware/) | Adding middleware to the API and testing it using Postman. |

## How to Run

Make sure that Node.js and npm are installed on your computer. Open CMD or the terminal in the repository folder and follow the commands for each activity.

For N5 and N6, I used Postman to test the API.

---

# Set 1

## N1 - Project Setup and Package Management

In this activity, I learned how to set up a Node.js project using npm. I also learned how to install packages and use the start script in package.json to run my program.

### Commands

```cmd
cd set1/n1-setup
npm install
npm start
```

After running the program, return to the repository folder using `cd ../..`.

### Written Answers

[N1 - Package Management Answers (PDF)](set1/n1-setup/N1_answers.pdf)

### Program Output

Version Check

![Version Check](set1/n1-setup/screenshots/version_check.png)

Package Configuration

![Package Configuration](set1/n1-setup/screenshots/package_json.png)

NPM Start Output

![NPM Start Output](set1/n1-setup/screenshots/npm_start_output.png)

## N2 - Modular Calculator

In this activity, I created a calculator using separate modules. I learned how to import and export functions and how to get input from the command line. I also added error messages for division by zero and invalid operations.

### Commands

```cmd
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8
node index.js divide 12 0
node index.js unknown 12 8
```

Return to the repository folder using `cd ../..`.

### Program Output

Calculator Operations

![Calculator Operations](set1/n2-calculator/screenshots/operations.png)

Error Handling

![Error Handling](set1/n2-calculator/screenshots/errors.png)

## N3 - File Manager

In this activity, I learned how to use the fs and path modules in Node.js. I created a program that allows the user to create, read, update, delete, and list text files using the command line.

### Commands

```cmd
cd set1/n3-file-manager
node index.js create demo.txt "Hello"
node index.js read demo.txt
node index.js update demo.txt "Additional text"
node index.js list
node index.js delete demo.txt
node index.js list
```

I used demo.txt as an example so that the existing files would not be affected.

Return to the repository folder using `cd ../..`.

### Program Output

Create File

![Create File](set1/n3-file-manager/screenshots/Create.png)

Read File

![Read File](set1/n3-file-manager/screenshots/Read.png)

Update File

![Update File](set1/n3-file-manager/screenshots/Update.png)

Delete File

![Delete File](set1/n3-file-manager/screenshots/Delete.png)

List Files

![List Files](set1/n3-file-manager/screenshots/List.png)

---

# Set 2

## N4 - Basic HTTP Server

In this activity, I learned how to create a simple server using the built-in http module in Node.js. I created three pages, which are the Home, About, and Contact pages. I also added a 404 error page for URLs that do not exist.

### Commands

```cmd
cd set2/n4-server
node server.js
```

Open the following URLs in your browser:

| Page | URL |
| --- | --- |
| Home | http://localhost:8000/ |
| About | http://localhost:8000/about |
| Contact | http://localhost:8000/contact |
| Page Not Found | http://localhost:8000/invalid |

Press `Ctrl + C` to stop the server.

Return to the repository folder using `cd ../..`.

### Program Output

Home Page

![Home Page](set2/n4-server/screenshots/Home%20Page.png)

About Page

![About Page](set2/n4-server/screenshots/About.png)

Contact Page

![Contact Page](set2/n4-server/screenshots/Contact.png)

404 Error Page

![404 Error Page](set2/n4-server/screenshots/404%20ERROR.png)

## N5 - REST-style API

In this activity, I created a simple API for managing student records. I used an array to store the student information instead of using a database. I learned how the GET, POST, PUT, and DELETE methods work by testing them using Postman.

I also added error handling for invalid JSON input and used a separate variable for generating student IDs to avoid duplicate IDs.

### Commands

```cmd
cd set2/n5-api
node server.js
```

Open Postman and use the following base URL:

```text
http://localhost:8000
```

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/students | Displays all students. |
| GET | /api/students/1 | Searches for a student by ID. |
| POST | /api/students | Adds a new student. |
| PUT | /api/students/2 | Updates a student's information. |
| DELETE | /api/students/3 | Deletes a student. |

For POST and PUT, go to Body, select raw, and choose JSON in Postman.

Example:

```json
{
    "name": "Sample Student",
    "course": "BSIT"
}
```

Press `Ctrl + C` to stop the server.

Return to the repository folder using `cd ../..`.

### API Documentation

[N5 - API Endpoints](set2/n5-api/README.md)

### Program Output

GET - All Students

![GET All Students](set2/n5-api/screenshots/GET_ALL.png)

GET - Student by ID

![GET Student by ID](set2/n5-api/screenshots/GET_ID.png)

POST - Add Student

![POST Add Student](set2/n5-api/screenshots/POST.png)

PUT - Update Student

![PUT Update Student](set2/n5-api/screenshots/PUT.png)

DELETE - Delete Student

![DELETE Student](set2/n5-api/screenshots/DELETE.png)

Student Not Found

![Student Not Found](set2/n5-api/screenshots/GET_NOT%20FOUND.png)

Invalid JSON

![Invalid JSON](set2/n5-api/screenshots/Invalid_json.png)

## N6 - Middleware and API Testing

In this activity, I used my previous program from N5 and added two middleware functions. The first middleware displays the HTTP method, URL, date, and time of every request in the terminal. The second middleware sets the Content-Type to application/json.

I also learned how next() works and why it is needed to continue the request to the next middleware or route handler. I used Postman to test each API endpoint and check if the middleware was working properly.

### Commands

```cmd
cd set2/n6-middleware
node server.js
```

Open Postman and use the following base URL:

```text
http://localhost:8000
```

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/students | Displays all students. |
| GET | /api/students/1 | Searches for a student by ID. |
| POST | /api/students | Adds a new student. |
| PUT | /api/students/2 | Updates a student's information. |
| DELETE | /api/students/3 | Deletes a student. |

For POST and PUT, go to Body, select raw, and choose JSON in Postman.

Example:

```json
{
    "name": "Sample Student",
    "course": "BSIT"
}
```

After sending a request, check the terminal to see the logger output.

Press `Ctrl + C` to stop the server.

Return to the repository folder using `cd ../..`.

### API Documentation

[N6 - API Endpoints](set2/n6-middleware/README.md)

### Written Answers

[N6 - Middleware Written Answers (DOCX)](set2/n6-middleware/N6_answers.docx)

### Program Output

GET - All Students

![GET All Students](set2/n6-middleware/screenshots/Get_All.png)

GET - Student by ID

![GET Student by ID](set2/n6-middleware/screenshots/Get_ID.png)

POST - Add Student

![POST Add Student](set2/n6-middleware/screenshots/POST.png)

PUT - Update Student

![PUT Update Student](set2/n6-middleware/screenshots/Update.png)

DELETE - Delete Student

![DELETE Student](set2/n6-middleware/screenshots/Delete.png)

Terminal Logger Output

![Terminal Logger Output](set2/n6-middleware/screenshots/Terminal%20Logger%20Output.png)

---

## Reference

- [Traversy Media - Node.js Crash Course](https://www.youtube.com/watch?v=32M1al-Y6Ag)
