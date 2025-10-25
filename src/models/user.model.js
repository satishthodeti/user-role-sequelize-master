const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      user_id: {
        type: DataTypes.STRING,
        unique: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      }
    },
    {
      tableName: 'users',
      timestamps: true,
      hooks: {
        beforeCreate: async (user) => {
          // Hash password
          if (user.password) {
            user.password = await bcrypt.hash(user.password, 10);
          }

          // Generate custom user_id
          const lastUser = await User.findOne({
            order: [['createdAt', 'DESC']]
          });

          let nextNumber = 1;
          if (lastUser && lastUser.user_id) {
            const lastNumber = parseInt(lastUser.user_id.replace(/^US/, ''), 10);
            nextNumber = lastNumber + 1;
          }

          user.user_id = `US${String(nextNumber).padStart(3, '0')}`;
        },
        beforeUpdate: async (user) => {
          if (user.changed('password')) {
            user.password = await bcrypt.hash(user.password, 10);
          }
        }
      }
    }
  );

  // Hide password when returning JSON
  User.prototype.toJSON = function () {
    const values = { ...this.get() };
    delete values.password;
    return values;
  };

  return User;
};
