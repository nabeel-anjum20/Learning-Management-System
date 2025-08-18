import express from 'express'
import { checkAuth, login, register } from '../../Controllers/AuthController/AuthController.js'

const authRouter = express.Router()


authRouter.route("/register").post(register)
authRouter.route("/login").post(login)
authRouter.route("/check-auth").get(checkAuth)

export default authRouter