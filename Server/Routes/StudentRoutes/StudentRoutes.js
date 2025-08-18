import express from 'express'
import { checkCourseBoughtOrNot, getAllCourse, getCourseBuyStudent, getCourseById } from '../../Controllers/StudentController/StudentController.js'


const studentCourseRouter = express.Router()

studentCourseRouter.route("/getAllCourse").get(getAllCourse)
studentCourseRouter.route("/getCourseDetailsById/:id").get(getCourseById)
studentCourseRouter.route("/getStudentBuyACourse/:id").get(getCourseBuyStudent)
studentCourseRouter.route("/purchase-info/:courseId/:studentId").get(checkCourseBoughtOrNot)

export default studentCourseRouter