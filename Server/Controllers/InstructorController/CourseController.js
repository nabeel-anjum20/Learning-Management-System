import Course from "../../Models/CourseModel.js"

const addNewCourse = async (request, responce) => {
    try {
        const { instructorId,
            instructorName,
            date,
            title,
            category,
            level,
            primaryLanguage,
            subtitle,
            description,
            pricing,
            objectives,
            welcomeMessage,
            image,
            students,
            curriculam,
            isPublished } = request.body

        if (!instructorId ||
            !instructorName ||
            !date ||
            !title ||
            !category ||
            !level ||
            !primaryLanguage ||
            !subtitle ||
            !description ||
            !pricing ||
            !objectives ||
            !welcomeMessage ||
            !image ||
            !students ||
            !curriculam ||
            !isPublished) {
            return responce.json({
                success: false,
                msg: "all fields are required"
            })
        }

        const createCourse = await Course.create({
            instructorId,
            instructorName,
            date,
            title,
            category,
            level,
            primaryLanguage,
            subtitle,
            description,
            pricing,
            objectives,
            welcomeMessage,
            image,
            students,
            curriculam,
            isPublished
        })
        return responce.json({
            success: true,
            msg: "course created successfully",
            data: createCourse
        })

    } catch (error) {
        return responce.json({
            success: false,
            msg: error.message
        })

    }
}

const getAllCourse = async (request, responce) => {
    try {
        const getAllCourses = await Course.find()
        if (getAllCourses) {
            return responce.json({
                success: true,
                msg: "all courses fetches",
                data: {
                    count: getAllCourses.length,
                    getAllCourses
                }
            })

        }
    } catch (error) {
        return responce.json({
            success: false,
            msg: error.message,
        })
    }
}

const getCourseById = async (request, responce) => {
    try {
        const { id } = request.params

        const course = await Course.findById(id)
        if (course) {
            return responce.json({
                success: true,
                msg: "course get successfully",
                data: course
            })
        }
    } catch (error) {
        return responce.json({
            success: false,
            msg:error.message,
        })
    }
}

const updateCourseById = async (request, response) => {
  try {
    const { id } = request.params

    const course = await Course.findById(id)
    if (!course) {
      return response.json({
        success: false,
        msg: "Course not found",
      })
    }

    const updatedCourse = await Course.findByIdAndUpdate(id, request.body, {
      new: true,
      runValidators: true, 
    })

    return response.json({
      success: true,
      msg: "Course updated successfully",
      data: updatedCourse,
    })
  } catch (error) {
    return response.json({
      success: false,
      msg: error.message,
    })
  }
}



const deleteCourseById = async(request , responce) => {
    try {
        const {id} = request.params

        const course = await Course.findById(id)
        if(!course){
            return responce.json({
            success: false,
            msg:"course not found"
        })    
        }else{
            await Course.findByIdAndDelete(id)
            return responce.json({
            success: true,
            msg:"course deleted sucessfully"
        })  
        }
    } catch (error) {
        return responce.json({
            success: false,
            msg:error.message,
        })
    }
}


export { addNewCourse, getAllCourse, getCourseById, updateCourseById , deleteCourseById }