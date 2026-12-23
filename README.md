# Assignment 2: Personal Portfolio Management System 

## Objective
A backend REST API for managing portfolio profiles, built with Node.js and Express using MVC architecture, modular routing, middleware and centralized error handling. Tested with Postman.

1. Create a Node.js project
•	Initialize the project using npm init -y.
•	Install Express using npm install express.

![alt text](images/image-1.png)

2. Create an Express server
•	Configure an Express server that listens on port 3000.
•	Configure JSON request parsing using express.json().
![alt text](images/image-2.png)
![alt text](images/image.png)

3. Implement MVC architecture
Organize the application into separate components:
•	Model: Manage portfolio data using JavaScript arrays or JSON files.
•	Controller: Process requests, validate input and prepare HTTP responses.
•	Routes: Define endpoints using express.Router() and connect them to the appropriate controller functions.
Keep routing, application logic, and data management separate. Do not implement all application functionality directly inside app.js.
![alt text](images/image-3.png)

5. Profile CRUD (Postman tests)
GET method
![alt text](images/image-5.png)
POST method
![alt text](images/image-4.png)
PUT method
![alt text](images/image-6.png)
DELETE method
![alt text](images/image-7.png)
GET (deleted profile)
![alt text](images/image-8.png)
500 test
![alt text](images/image-9.png)
Terminal log:
GET / 404 8ms
Error: test crash
GET /api/crash 500 3ms