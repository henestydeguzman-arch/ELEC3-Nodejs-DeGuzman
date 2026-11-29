
// Henesty G. De Guzman
// IV BSIT A
// N6: Middleware and API Testing
// Date: November 22, 2026

import http from 'http';

const PORT = 8000;

let students = [
    {id: 1, name: 'Henesty De Guzman', course: 'BSIT'},
    {id: 2, name: 'Cyven John Pastrana', course: 'BSIT'},
    {id: 3, name: 'JayAnne Bautista', course: 'BSIT'}
];

// Generates a unique ID for every new student
let nextId = 4;

// Middleware 1: Logger
function loggerMiddleware(req, res, next){
    console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
    next();
}

// Middleware 2: JSON Header
function jsonMiddleware(req, res, next){
    res.setHeader('Content-Type', 'application/json');
    next();
}

// Create Server
const server = http.createServer((req, res) => {

    // Run the middleware
    loggerMiddleware(req, res, () => {
        jsonMiddleware(req, res, () => {

            // GET all students
            if(req.url === '/api/students' && req.method === 'GET'){
                res.statusCode = 200;
                res.end(JSON.stringify(students));
            }

            // GET one student by ID
            else if(req.url.startsWith('/api/students/') && req.method === 'GET'){
                const id = Number(req.url.split('/')[3]);
                const student = students.find(student => student.id === id);

                if(student){
                    res.statusCode = 200;
                    res.end(JSON.stringify(student));
                }
                else{
                    res.statusCode = 404;
                    res.end(JSON.stringify({message: 'Student not found'}));
                }
            }

            // POST to add a new student
            else if(req.url === '/api/students' && req.method === 'POST'){
                let body = '';

                req.on('data', chunk => {
                    body += chunk;
                });

                req.on('end', () => {
                    try {
                        const data = JSON.parse(body);

                        const newStudent = {
                            id: nextId++,
                            name: data.name,
                            course: data.course
                        };

                        students.push(newStudent);

                        res.statusCode = 201;
                        res.end(JSON.stringify(newStudent));
                    }
                    catch(error){
                        res.statusCode = 400;
                        res.end(JSON.stringify({message: 'Invalid JSON format'}));
                    }
                });
            }

            // PUT to update an existing student
            else if(req.url.startsWith('/api/students/') && req.method === 'PUT'){
                const id = Number(req.url.split('/')[3]);
                const student = students.find(student => student.id === id);

                if(student){
                    let body = '';

                    req.on('data', chunk => {
                        body += chunk;
                    });

                    req.on('end', () => {
                        try {
                            const data = JSON.parse(body);

                            student.name = data.name;
                            student.course = data.course;

                            res.statusCode = 200;
                            res.end(JSON.stringify(student));
                        }
                        catch(error){
                            res.statusCode = 400;
                            res.end(JSON.stringify({message: 'Invalid JSON format'}));
                        }
                    });
                }
                else{
                    res.statusCode = 404;
                    res.end(JSON.stringify({message: 'Student not found'}));
                }
            }

            // DELETE a student
            else if(req.url.startsWith('/api/students/') && req.method === 'DELETE'){
                const id = Number(req.url.split('/')[3]);
                const student = students.find(student => student.id === id);

                if(student){
                    students = students.filter(student => student.id !== id);

                    res.statusCode = 200;
                    res.end(JSON.stringify({message: 'Student deleted successfully'}));
                }
                else{
                    res.statusCode = 404;
                    res.end(JSON.stringify({message: 'Student not found'}));
                }
            }

            // If the route doesn't exist
            else{
                res.statusCode = 404;
                res.end(JSON.stringify({message: 'Route not found'}));
            }

        });
    });

});

// Start Server
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
