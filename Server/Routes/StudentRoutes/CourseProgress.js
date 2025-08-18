import express from 'express'
import { getCurrentProgress, markLectureAsCompleted, rewatchProgress } from '../../Controllers/StudentController/ProgressController.js'

const ProgressRouter = express.Router()

ProgressRouter.route("/get/:courseId/:userId").get(getCurrentProgress)
ProgressRouter.route("/marked-progress/:courseId/:userId/:lectureId").post(markLectureAsCompleted )
ProgressRouter.route("/rewatch-progress/:courseId/:userId").put(rewatchProgress)

export default ProgressRouter