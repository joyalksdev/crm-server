// Import express and create router 
 const express = require('express')
const userRouter = express.Router()

// Import middleware to verify JWT token before accessing routes
const checkUser = require('../middlewares/authMiddleware')

// Import controller functions for handling logic
const {createUser, getUsers, getUserById, updateUser, deleteUser} = require('../controllers/userController')

// Route to fetch list of all Users
userRouter.get('/', checkUser, getUsers)

// Route to fetch one Users using its ID
userRouter.get('/:id', checkUser, getUserById)

// Route to add a new Users to database
userRouter.post('/', checkUser, createUser)

// Route to update existing Users details
userRouter.patch('/:id', checkUser, updateUser)

// Route to update existing Users details
userRouter.delete('/:id', checkUser, deleteUser)

// Export router so it can be used in server.js
module.exports = userRouter