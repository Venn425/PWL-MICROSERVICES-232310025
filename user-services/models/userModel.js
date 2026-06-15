const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    id: {
        type: INTEGER(10),
        auto: true,
        primaryKey: true
    },
    email: {
        type: VARCHAR(100),
        required: true,
        unique: true
    },
    username: {
        type: VARCHAR(50),
        required: true,
        unique: true
    },
    password: {
        type: VARCHAR(255),
        required: true
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true // otomatis createdAt & updatedAt
});

module.exports = mongoose.model("User", userSchema);