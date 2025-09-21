import dotenv from 'dotenv'
import connectDB from './db/index.js'

dotenv.config({
    path: './.env'
})
import { app } from './app.js'

connectDB()

app.listen(process.env.PORT, ()=> {
    console.log(`Server is running on Port: ${process.env.PORT}`)
})