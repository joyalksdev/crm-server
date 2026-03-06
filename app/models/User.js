// Import mongoose
const mongoose = require("mongoose");

// Schema for storing system users
const userSchema = new mongoose.Schema({
    // Username of the user
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    // Password of the user
    password: {
        type: String,
        required: true,
    },
    // Role of the user in the CRM
  role: {
    type: String,
    enum: ["admin", "agent", "support"],
    default: "agent",
  },
});

module.exports = mongoose.model("User", userSchema);

// Export User model
