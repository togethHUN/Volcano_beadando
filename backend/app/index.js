import dotenvFlow from 'dotenv-flow'
dotenvFlow.config() 
import app from './app.js'

const PORT = process.env.APP_PORT || 8000

app.listen(PORT, () => {
    console.log(`Listening on port: ${PORT}`)
})