const express = require('express');
const router = express.Router();
const roleCtrl = require('../controllers/role.controller');
const validate = require('../middlewares/validate');
const { createRole, updateRole } = require('../validators/role.validator');

router.post('/', validate(createRole), roleCtrl.createRole);
router.get('/', roleCtrl.getRoles);
router.get('/:id', roleCtrl.getRoleById);
router.put('/:id', validate(updateRole), roleCtrl.updateRole);
router.delete('/:id', roleCtrl.deleteRole);

module.exports = router;
