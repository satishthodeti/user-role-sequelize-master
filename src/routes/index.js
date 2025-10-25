// Top: imports / requires
const express = require('express');
const userRoutes = require('./user.routes');
const roleRoutes = require('./role.routes');

// Initialize router
const router = express.Router();

// Define routes
router.use('/users', userRoutes);
router.use('/roles', roleRoutes);

// Export router
module.exports = router;
