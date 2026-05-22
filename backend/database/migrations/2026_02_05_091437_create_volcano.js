import { DataTypes } from 'sequelize';

async function up({context: QueryInterface}) {
  await QueryInterface.createTable('volcanoes', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    volcano_name: { type: DataTypes.STRING,  allowNull: false  },
    location: { type: DataTypes.STRING,  allowNull: true  },
    type: { type: DataTypes.STRING,  allowNull: true  },
    last_eruption: { type: DataTypes.INTEGER,  allowNull: true  },
    alert_level: { type: DataTypes.INTEGER,  allowNull: true  },
    createdAt: { type: DataTypes.DATE },
    updatedAt: { type: DataTypes.DATE }    
  });
}

async function down({context: QueryInterface}) {
  await QueryInterface.dropTable('volcanoes');
}

export { up, down }
