const { User, Role, UserRole, sequelize } = require('../models');

const createUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const user = await User.create({ name, email, password });
        res.status(201).json({ success: true, data: user });
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            err.status = 400;
            err.message = 'Email already exists';
        }
        next(err);
    }
};

const getUsers = async (req, res, next) => {
    try {
        const users = await User.findAll({ include: [{ model: Role, as: 'roles' }], });
        res.json({ success: true, data: users });
    } catch (err) { next(err); }
};

const getUserById = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id, { include:  [{ model: Role, as: 'roles' }] });
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        res.json({ success: true, data: user });
    } catch (err) { next(err); }
};

const updateUser = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        await user.update(req.body);
        res.json({ success: true, data: user });
    } catch (err) { next(err); }
};

const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        await user.destroy();
        res.json({ success: true, message: 'User deleted' });
    } catch (err) { next(err); }
};

// Assign role(s) to user - accept an array of roleIds
const assignRoles = async (req, res, next) => {
    const transaction = await sequelize.transaction();
    try {
        const { roleIds } = req.body; // array of role UUIDs
        const user = await User.findByPk(req.params.id, { transaction });
        if (!user) { await transaction.rollback(); return res.status(404).json({ success: false, message: 'User not found' }); }

        // Validate roles exist
        const roles = await Role.findAll({
            where: { id: roleIds }, transaction, include: [{ model: User, as: 'users' }],
        });
        if (roles.length !== roleIds.length) {
            await transaction.rollback();
            return res.status(400).json({ success: false, message: 'One or more roles not found' });
        }

        // Set roles - this replaces associations
        await user.setRoles(roleIds, { transaction });
        await transaction.commit();
        const userWithRoles = await User.findByPk(req.params.id, { include: Role });
        res.json({ success: true, data: userWithRoles });
    } catch (err) {
        await transaction.rollback();
        next(err);
    }
};

// Add single role (non-destructive)
const addRole = async (req, res, next) => {
    try {
        const { roleId } = req.body;
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        const role = await Role.findByPk(roleId);
        if (!role) return res.status(404).json({ success: false, message: 'Role not found' });

        await user.addRole(role);
        const userWithRoles = await User.findByPk(req.params.id, { include: Role });
        res.json({ success: true, data: userWithRoles });
    } catch (err) { next(err); }
};

const removeRole = async (req, res, next) => {
    try {
        const { roleId } = req.body;
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });
        const role = await Role.findByPk(roleId);
        if (!role) return res.status(404).json({ success: false, message: 'Role not found' });

        await user.removeRole(role);
        const userWithRoles = await User.findByPk(req.params.id, { include: Role });
        res.json({ success: true, data: userWithRoles });
    } catch (err) { next(err); }
};

module.exports = {
    createUser, getUsers, getUserById, updateUser, deleteUser, assignRoles, addRole, removeRole
};
