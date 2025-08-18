import express from 'express'
import { addNewCourse, deleteCourseById, getAllCourse, getCourseById, updateCourseById } from '../../Controllers/InstructorController/CourseController.js'

const courseRouter = express.Router()

courseRouter.route("/addCourse").post(addNewCourse)
courseRouter.route("/getAllCourse").get(getAllCourse)
courseRouter.route("/getCourseById/:id").get(getCourseById)
courseRouter.route("/updateCourseById/:id").put(updateCourseById)
courseRouter.route("/deleteCourseById/:id").delete(deleteCourseById)

export default courseRouter