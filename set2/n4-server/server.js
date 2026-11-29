// Henesty G. De Guzman
// IV BSIT A
// N4: Basic HTTP Server
// Date: November 21, 2026

import http from 'http';  // Import the http module to create a server
const PORT = 8000; // Set the port number for the server


const server = http.createServer((req, res) =>{  // This will create our server and handle the requests from the browser

    if(req.url === '/') {
        res.writeHead(200, {'Content-type': 'text/html'});  // Set the status code and content type
        res.end('<h1>Henesty G. De Guzman IV BSIT - A</h1> ');
    }
 
    else if(req.url === '/about'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>I am a fourth-year BSIT student passionate about learning and exploring technology.</h1>');
    }

    else if(req.url === '/contact'){
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h1>My Contact: henestydeguzman@gmail.com</h1><h2>You can contact me for inquiries.</h2>');
    }

     // If the URL is not included in the conditions above, it will show the 404 page
    else{
        res.writeHead(404, {'Content-Type': 'text/html'});
           res.end(` <div style="text-align: center; margin-top: 100px;">
            <h1>404</h1>
            <h2>PAGE NOT FOUND</h2>
        </div>
    `);

    }

});

// This will start the server and listen on port 8000
server.listen(PORT, () =>{
    console.log(`Server running on port ${PORT}`);
});