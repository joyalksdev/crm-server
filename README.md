# CRM Backend – Module 3 Assignment - ENTRI

This project is a simple CRM backend built using Node.js, Express, and MongoDB.

It provides basic REST APIs to manage:

* Users
* Customers
* Cases

The application follows a simple MVC structure with routes, controllers, and models. It supports creating, reading, updating, and deleting records for the CRM system.

Authentication (JWT) was intentionally skipped as it was not covered yet in the course.

### Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

### API Endpoints

**Users**

* GET /api/users
* GET /api/users/:id
* POST /api/users
* PATCH /api/users/:id
* DELETE /api/users/:id

**Customers**

* GET /api/customers
* GET /api/customers/:id
* POST /api/customers
* PATCH /api/customers/:id
* DELETE /api/customers/:id

**Cases**

* GET /api/cases
* GET /api/cases/:id
* POST /api/cases
* PATCH /api/cases/:id
* DELETE /api/cases/:id
