module.exports = (sequelize, DataTypes) => {
  const Role = sequelize.define(
    'Role',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,       // auto-increment integer PK
        primaryKey: true,
      },
      role_id: {
        type: DataTypes.STRING,    // custom sequential ID like RL001
        unique: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: 'roles',
      timestamps: true,
      hooks: {
        async beforeCreate(role) {
          // Generate role_id based on last inserted row
          const lastRole = await Role.findOne({
            order: [['id', 'DESC']], // latest auto-incremented ID
          });

          let nextNumber = 1;
          if (lastRole && lastRole.role_id) {
            const lastNumber = parseInt(lastRole.role_id.replace('RL', ''), 10);
            nextNumber = lastNumber + 1;
          }

          role.role_id = `RL${String(nextNumber).padStart(3, '0')}`;
        },
      },
    }
  );

  return Role;
};
