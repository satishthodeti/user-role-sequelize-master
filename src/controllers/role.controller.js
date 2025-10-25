const { Role, User } = require('../models');

const createRole = async (req, res, next) => {
    try {
        const role = await Role.create(req.body);
        res.status(201).json({ success: true, data: role });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            err.status = 400;
            err.message = 'Role name already exists';
        }
        next(err);
    }
};

const getRoles = async (req, res, next) => {
    try {
        console.log('getRoles');
        const roles = await Role.findAll({
            include: [{ model: User, as: 'users' }],
        });
        res.json({ success: true, data: roles });
    } catch (err) { next(err); }
};

const getRoleById = async (req, res, next) => {
    try {
        const role = await Role.findByPk(req.params.id, { include: [{ model: User, as: 'users' }] });
        if (!role) return res.status(404).json({ success: false, message: 'Role not found' });
        res.json({ success: true, data: role });
    } catch (err) { next(err); }
};

const updateRole = async (req, res, next) => {
    try {
        const role = await Role.findByPk(req.params.id);
        if (!role) return res.status(404).json({ success: false, message: 'Role not found' });
        await role.update(req.body);
        res.json({ success: true, data: role });
    } catch (err) { next(err); }
};

const deleteRole = async (req, res, next) => {
    try {
        const role = await Role.findByPk(req.params.id);
        if (!role) return res.status(404).json({ success: false, message: 'Role not found' });
        await role.destroy();
        res.json({ success: true, message: 'Role deleted' });
    } catch (err) { next(err); }
};

module.exports = { createRole, getRoles, getRoleById, updateRole, deleteRole };
