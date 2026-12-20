import app from '../src/app/app.js'
import config from './config/config.js'
import { connectDB } from './config/db.js'


const startServer = async () => {
    try {
        await connectDB()

        app.listen(config.PORT, () => {
            console.log(`Server is running on por ${config.PORT}`)
        })
    } catch (error) {
        console.log("Could not start the server: ", error.message)
    }
}

startServer()