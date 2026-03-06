// Import express and create router
const express = require('express')
const customerRouter = express.Router()

// Import middleware to verify JWT token before accessing routes
const checkUser = require('../middlewares/authMiddleware')

// Import controller functions for handling logic
const {createCustomer, getAllCustomers, getCustomerById, updateCustomer, deleteCustomer} = require('../controllers/customerController')

// Route to fetch list of all customers
customerRouter.get('/', checkUser, getAllCustomers)

// Route to fetch one customer using its ID
customerRouter.get('/:id', checkUser, getCustomerById)

// Route to add a new customer to database
customerRouter.post('/', checkUser, createCustomer)

// Route to update existing customer details
customerRouter.patch('/:id', checkUser, updateCustomer)

// Route to remove a customer from database
customerRouter.delete('/:id', checkUser, deleteCustomer)

// Export router so it can be used in server.js
module.exports = customerRouter