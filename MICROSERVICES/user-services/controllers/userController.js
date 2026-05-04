const User = require("../models/userModel");

// CREATE
exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// READ ALL
exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

// READ BY ID
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch {
        res.status(400).json({ message: "Invalid ID" });
    }
};

// UPDATE
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(user);
    } catch {
        res.status(400).json({ message: "Update failed" });
    }
};

// DELETE
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted" });
    } catch {
        res.status(400).json({ message: "Delete failed" });
    }
};