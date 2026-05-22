import { Sequelize } from 'sequelize'
import dotenvFlow from 'dotenv-flow'
import path from 'path'

dotenvFlow.config()

const rootDir = process.cwd()

const storagePath = (process.env.DB_STORAGE && process.env.DB_STORAGE !== ':memory:')
? path.join(rootDir, process.env.DB_STORAGE)
: path.join(rootDir, 'database.sqlite')

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        dialect: "sqlite",
        storage: "./database.sqlite",
        host: process.env.DB_HOST,
        logging: process.env.APP_LOG === 'console.log' ? console.log : false,
        dialectOptions: {}
    }
)

export default sequelize
