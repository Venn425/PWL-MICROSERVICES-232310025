const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.post("/", userController.createUser);       // CREATE
router.get("/", userController.getUsers);          // READ ALL
router.get("/:id", userController.getUserById);    // READ BY ID
router.put("/:id", userController.updateUser);     // UPDATE
router.delete("/:id", userController.deleteUser);  // DELETE

module.exports = router;