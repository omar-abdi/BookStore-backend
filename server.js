
import express from "express"
import dotenv from "dotenv"
import connectDB from "./Config.js/db.js"
import path from "path"

import bookRouter from "./routes/bookRoutes.js"
import cors from "cors"

dotenv.config()

   connectDB();
const app =express()
app.use(cors())
app.use(express.json());
app.use("/api/books", bookRouter)
const PORT = process.env.PORT||3000;


//test router


app.listen(PORT,()=>{

    console.log(`server is runing at localhost${PORT}`)
})