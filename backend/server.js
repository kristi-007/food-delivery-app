import express from 'express'
import cors from 'cors'
import { connectDB } from './Config/db.js'
import foodRouter from './Routes/FoodRoute.js'
import userRouter from './Routes/UserRoute.js'
import 'dotenv/config';
import cartRouter from './Routes/CartRoute.js'
import orderRouter from './Routes/OrderRoute.js'


//app config
const app = express()
const port = 4000

//middleware
app.use(express.json())
app.use(cors())

//db connection
connectDB();

//api endpoints
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

app.get("/",(req,res)=>{
    res.send("API WORKING")
})

app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})

// mongodb+srv://user:1password1@cluster0.1b5mev3.mongodb.net/?
