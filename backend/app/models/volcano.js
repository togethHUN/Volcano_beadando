import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Volcano = sequelize.define('volcanoes', {
    volcano_name: { type: DataTypes.STRING,  allowNull: false  },
    location: { type: DataTypes.STRING,  allowNull: true  },
    type: { type: DataTypes.STRING,  allowNull: true  },
    last_eruption: { type: DataTypes.INTEGER,  allowNull: true  },
    alert_level: { type: DataTypes.INTEGER,  allowNull: true  }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Volcano
