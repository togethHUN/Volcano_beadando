import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Researcher = sequelize.define('researchers', {
    full_name: { type: DataTypes.STRING,  allowNull: false  },
    specialization: { type: DataTypes.STRING,  allowNull: true  },
    affiliation: { type: DataTypes.STRING,  allowNull: true  },
    experience_years: { type: DataTypes.INTEGER,  allowNull: true  }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Researcher
