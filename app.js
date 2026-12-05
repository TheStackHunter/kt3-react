// 4 - я тема Прокат великов

import express from "express"
import path from "path"
import velikRouter from "./routes/velikRoute.js"
import userRouter from "./routes/userRoute.js"
import fileUpload from "express-fileupload"
import { fileURLToPath  } from "url"
import connectDB from "./config/db.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
app.use(express.json())
app.use(fileUpload({}))
app.use('/uploads' , express.static(path.resolve(__dirname, "uploads")))
connectDB()

app.use(express.static("public"))
app.use("/api/velik", velikRouter)
app.use("/api/user", userRouter)

const PORT = 5000

app.listen(PORT, ()=> {
    console.log("Сервер успешно запущен");
    
})
