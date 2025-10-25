const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/user.controller');
const validate = require('../middlewares/validate');
const { createUser, updateUser } = require('../validators/user.validator');

// basic CRUD
router.post('/', validate(createUser), userCtrl.createUser);
router.get('/', userCtrl.getUsers);
router.get('/:id', userCtrl.getUserById);
router.put('/:id', validate(updateUser), userCtrl.updateUser);
router.delete('/:id', userCtrl.deleteUser);

// role management
router.post('/:id/roles', userCtrl.assignRoles); // set roles (replace)
router.post('/:id/roles/add', userCtrl.addRole); // add a role
router.post('/:id/roles/remove', userCtrl.removeRole); // remove a role

module.exports = router;
