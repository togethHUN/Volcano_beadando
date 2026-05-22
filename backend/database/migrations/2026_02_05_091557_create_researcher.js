import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('researchers', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    full_name: { type: DataTypes.STRING,  allowNull: false  },
    specialization: { type: DataTypes.STRING,  allowNull: true  },
    affiliation: { type: DataTypes.STRING,  allowNull: true  },
    experience_years: { type: DataTypes.INTEGER,  allowNull: true  },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }    
  });
}

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('researchers');
}

export { up, down }
