import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import connectDB from "./config/db.js"
import authRouter from "./routes/auth.route.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
connectDB()


// api routes
app.use("/api/v1",authRouter)

// health check route
app.get("/",(req,res)=>{
    res.send("Server is running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})