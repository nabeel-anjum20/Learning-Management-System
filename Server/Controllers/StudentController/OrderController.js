import Course from "../../Models/CourseModel.js"
import order from "../../Models/OrderModel.js"


const createOrder = async(request, responce) => {
    try {
        const {
        userId,
        userName,
        userEmail,
        orderStatus,
        paymentMethod,
        paymentStatus,
        orderDate,
        payerId,
        paymentId,
        instructorId,
        instructorName,
        courseId,
        courseTitle,
        courseImage,
        coursePricing
    }  = request.body
    
    if (
      !userId ||
      !userName ||
      !userEmail ||
      !orderStatus ||
      !paymentMethod ||
      !paymentStatus ||
      !orderDate ||
      !paymentId ||
      !payerId ||
      !instructorId ||
      !instructorName ||
      !courseId ||
      !courseTitle ||
      !courseImage ||
      !coursePricing
    ) {
      return responce.json({
            success: false,
            msg:"all fields are required"
        })
    }

    const existCourse = await Course.findOne({_id:courseId})

    if(!existCourse){
        return responce.json({
            success: false,
            msg:"course not founcd"
        })
    }

    const buyCourseStudent = existCourse.students.find((student) => student.studentId == userId)

    if(buyCourseStudent){
        return responce.json({
            success: false,
            msg:"student buy a course already"
        })
    }


    const createOrder = await order.create({
        userId,
        userName,
        userEmail,
        orderStatus,
        paymentMethod,
        paymentStatus,
        orderDate,
        payerId,
        paymentId,
        instructorId,
        instructorName,
        courseId,
        courseTitle,
        courseImage,
        coursePricing
    })

    existCourse.students.push({
        studentId:userId,
        studentName:userName,
        studentEmail:userEmail,
        paidAmount:coursePricing,
    })

    existCourse.save()

    return responce.json({
            success: true,
            msg:"order create successfully",
            data:createOrder
        })

    } catch (error) {
        return responce.json({
            success: false,
            msg:error.message,
        })
    }
}



export { createOrder }