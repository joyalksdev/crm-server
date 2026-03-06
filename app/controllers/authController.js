// Import User model
const User = require('../models/User')

// Import bcrypt for password hashing
const bcrypt = require('bcryptjs')

// Import jsonwebtoken for creating login tokens
const jwt = require('jsonwebtoken')


// Controller to register a new user
const registerUser = async(req,res)=>{
    try {

        // Get user data from request body
        const {username, email, password, role} = req.body

        // Check if required fields are provided
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        
        // Check if user already exists with same email
        const userExist = await User.findOne({email})

        if(userExist){
            return res.status(400).json({
                success:false,
                message:"User already exists"})
        }

        // Hash the password before saving to database
        const hashedPassword = await bcrypt.hash(password,10)

        // Create new user object
        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: role || "agent",
        })

        // Save user to database
        await newUser.save()
        
        // Send success response
        res.status(200).json({
            success:true,
            message:"User registered successfully"
        })

    } catch (error) {

        // Handle server errors
        res.status(500).json({
            success:false,
            message:"Registration failed",
            error:error.message
        })
    }
}


// Controller to login a user
const loginUser = async(req,res) =>{
    try {

        // Get login data from request
        const {email,password} = req.body

        // Find user by email
        const user = await User.findOne({ email })

        // If user not found
        if(!user){
             return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        // Compare entered password with stored hashed password
        const matchPass = await bcrypt.compare(password, user.password)

        if(!matchPass){
             return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }

        // Create JWT token for authentication
        const token = jwt.sign(
            {id: user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        )

        // Send login success response with token
        res.status(200).json({
            success: true,
            message: "Login successful",
            token
        })


    } catch (error) {

        // Handle login errors
         res.status(500).json({
            success: false,
            message: "Login failed",
            error: error.message
        })
    }
}

// Export controller functions
module.exports = {registerUser, loginUser}