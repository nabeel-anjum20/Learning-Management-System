import express from 'express'
import { createOrder } from '../../Controllers/StudentController/OrderController.js'

const studentOrderRouter = express.Router()

studentOrderRouter.route("/create-order").post(createOrder)

export default studentOrderRouter