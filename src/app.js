import express from 'express' 
import cors from 'cors' 
import cookieParser from 'cookie-parser' 

const app = express() 

app.use(cors({
    origin: ['https://shanture-frontend-flax.vercel.app' , 'http://localhost:5173'], 
    credentials: true
}))

app.use(express.json({limit: '16kb'}))
app.use(express.urlencoded({extended: true})) 
app.use(express.static('public')) 
app.use(cookieParser()) 

import userRouter from './routes/user.routes.js'
import SalesRouter from './routes/sales.routes.js' 

app.use('/api/v1/user', userRouter) 
app.use('/api/v1/sales', SalesRouter) 

export {app}