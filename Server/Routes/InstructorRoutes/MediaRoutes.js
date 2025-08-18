import express from 'express'
import multer from 'multer'
import { addBulkMedia, addMedia, deleteMedia } from '../../Controllers/InstructorController/MediaController.js'

const upload = multer({dest:"/uploads"})

const mediaRouter = express.Router()

mediaRouter.route("/upload").post(upload.single("file") , addMedia)
mediaRouter.route("/bulk-upload").post(upload.array("files" , 10) , addBulkMedia)
mediaRouter.route("/delete/:id").delete(deleteMedia)


export default mediaRouter