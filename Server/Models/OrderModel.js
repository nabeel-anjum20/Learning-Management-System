import mongoose from "mongoose";


const orderSchema = mongoose.Schema({
    userId:String,
    userName:String,
    userEmail:String,
    orderStatus:String,
    paymentMethod:String,
    paymentStatus:String,
    orderDate:Date,
    payerId:String,
    paymentId:String,
    instructorId:String,
    instructorName:String,
    courseId:String,
    courseTitle:String,
    courseImage:String,
    coursePricing:String
})


const order = mongoose.model("Orders" , orderSchema)

export default order