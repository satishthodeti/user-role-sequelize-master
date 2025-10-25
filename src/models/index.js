const { Sequelize, DataTypes } = require('sequelize');
const { db: dbConfig } = require('../config/config');

// Import model definitions
const userModel = require('./user.model');
const roleModel = require('./role.model');
const userRoleModel = require('./userRole.model');

// Initialize Sequelize instance
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging || false,
  }
);

// Initialize models
const User = userModel(sequelize, DataTypes);
const Role = roleModel(sequelize, DataTypes);
const UserRole = userRoleModel(sequelize, DataTypes);

// Define associations (Many-to-Many)
User.belongsToMany(Role, {
  through: UserRole,
  foreignKey: 'userId',
  otherKey: 'roleId',
  as: 'roles', // alias must be used in include
});

Role.belongsToMany(User, {
  through: UserRole,
  foreignKey: 'roleId',
  otherKey: 'userId',
  as: 'users', // alias must be used in include
});

// Export models and sequelize
module.exports = {
  sequelize,
  Sequelize,
  User,
  Role,
  UserRole,
};
