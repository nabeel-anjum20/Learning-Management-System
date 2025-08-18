import express from 'express'
import dotenv from 'dotenv'
import connectDb from './Database/ConnectDb.js'
dotenv.config()
import cors from 'cors'
import authRouter from './Routes/AuthRoutes/AuthRoutes.js'
import mediaRouter from './Routes/InstructorRoutes/MediaRoutes.js'
import courseRouter from './Routes/InstructorRoutes/CourseRoutes.js'
import studentCourseRouter from './Routes/StudentRoutes/StudentRoutes.js'
import studentOrderRouter from './Routes/StudentRoutes/OrderRoutes.js'
import ProgressRouter from './Routes/StudentRoutes/CourseProgress.js'


const port = process.env.PORT || 5001

const app = express()
connectDb()

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173",
    methods:["POST" , "GET" , "PUT" , "DELETE"],
    allowedHeaders:["Content-Type" , "Authorization"]
}))


app.use("/api/v1/auth" , authRouter)
app.use("/api/v1/media" , mediaRouter)
app.use("/api/v1/instructor/course" , courseRouter)
app.use("/api/v1/student/course" , studentCourseRouter)
app.use("/api/v1/student/order" , studentOrderRouter)
app.use("/api/v1/student/course-progress" , ProgressRouter)

app.listen(port , () => {
    console.log(`server running ${port}`)
})