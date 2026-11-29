
// Henesty G. De Guzman
// IV BSIT A
// N5: REST-style API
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

const server = http.createServer((req, res) =>{

    // GET all students
    if(req.url === '/api/students' && req.method === 'GET'){
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(students));
    }

    // GET one student by ID
    else if(req.url.startsWith('/api/students/') && req.method === 'GET'){

        const id = Number(req.url.split('/')[3]);
        const student = students.find(student => student.id === id);

        if(student){
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(student));
        }
        else{
            res.writeHead(404, {'Content-Type': 'application/json'});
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

                res.writeHead(201, {'Content-Type': 'application/json'});
                res.end(JSON.stringify(newStudent));
            }
            catch(error){
                res.writeHead(400, {'Content-Type': 'application/json'});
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

                    res.writeHead(200, {'Content-Type': 'application/json'});
                    res.end(JSON.stringify(student));
                }
                catch(error){
                    res.writeHead(400, {'Content-Type': 'application/json'});
                    res.end(JSON.stringify({message: 'Invalid JSON format'}));
                }
            });
        }
        else{
            res.writeHead(404, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({message: 'Student not found'}));
        }
    }

    // DELETE a student
    else if(req.url.startsWith('/api/students/') && req.method === 'DELETE'){

        const id = Number(req.url.split('/')[3]);
        const student = students.find(student => student.id === id);

        if(student){
            students = students.filter(student => student.id !== id);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({message: 'Student deleted successfully'}));
        }
        else{
            res.writeHead(404, {'Content-Type': 'application/json'});
            res.end(JSON.stringify({message: 'Student not found'}));
        }
    }

    // If the route doesn't exist
    else{
        res.writeHead(404, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({message: 'Route not found'}));
    }

});

// This will start the server and listen on port 8000
server.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
});
