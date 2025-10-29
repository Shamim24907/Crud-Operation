const express = require('express');
const router = express.Router();
const userController = require('../Controllers/userController');

// Create user
router.post('/create', userController.createUser);

// Get all users
router.get('/getall', userController.getAllUsers);

// Get user by email
router.get('/:email', userController.getUserByEmail);

// Update user by email
router.put('/:email', userController.updateUser);

// Delete user by email
router.delete('/:email', userController.deleteUser);

module.exports = router;