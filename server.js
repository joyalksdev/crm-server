// Load environment variables from .env file
require('dotenv').config()

const cors = require("cors")

// Import Express framework
const express = require('express')
const app = express()

const frontend_url = process.env.FRONTEND_URL

app.use(cors({
   origin: frontend_url,credentials: true}))
   

// Import database connection function
const connectDB = require("./config/db");

// Import route handlers
const caseRoutes = require('./app/routes/caseRoutes')
const customerRoutes = require('./app/routes/customerRoutes')
const userRouter = require('./app/routes/userRoutes')
const authRoutes = require('./app/routes/authRoutes')
// Middleware to parse incoming JSON requests
app.use(express.json())


// Connect to MongoDB database
connectDB()

app.use('/api/auth', authRoutes)

// Register API routes
// Customer related endpoints
app.use('/api/customers',customerRoutes)

// Case related endpoints
app.use('/api/cases',caseRoutes)

// User related endpoints
app.use('/api/users',userRouter)

// Define server port (from .env or default 3000)
const port = process.env.PORT || 3000;

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

// Start the server
app.listen(port,()=>{
    console.log(`Server Started at (port:${port})`)
})