const jwt = require('jsonwebtoken')
const checkUser = (req, res, next) => {
    try {
        const token = req.headers.authorization

        if(!token) {
            return res.status(401).json({
                success:false,
                message:"Not authorized, no token"
            })
        }

        const cleanToken = token.split(" ")[1]

        const decoded = jwt.verify(cleanToken, process.env.JWT_SECRET)

        req.user = decoded

        next()
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Token invalid or expired"
        })
    }
}

module.exports = checkUser