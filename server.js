
import express from "express"
import dotenv from "dotenv"
import connectDB from "./Config.js/db.js"
  import Book from "./Models/bookModels.js";

import bookRouter from "./routes/bookRoutes.js"

dotenv.config()
   connectDB();
const app =express()
app.use(express.json());
const PORT = process.env.PORT||3000
//test router

app.use("/api/books", bookRouter)
app.listen(PORT,()=>{

    console.log(`server is runing at localhost${PORT}`)
})