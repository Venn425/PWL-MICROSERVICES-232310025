const User = require("../models/User");

// GET ALL
exports.getAllUsers = async (req, res) => {
    const data = await User.find();
    res.json(data);
};

// GET BY ID
exports.getUserById = async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
};

// CREATE
exports.createUser = async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
};

// UPDATE
exports.updateUser = async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(user);
};

// DELETE
exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
};