import Course from "../../Models/CourseModel.js"

const getAllCourse = async (request, responce) => {
    try {

        const {
            category = "",
            level = "",
            primaryLanguage = "",
            sort = "price-lowtohigh",
        } = request.query;

        let filters = {}

        if (category.length) {
            filters.category = { $in: category.split(",") };
        }
        if (level.length) {
            filters.level = { $in: level.split(",") };
        }
        if (primaryLanguage.length) {
            filters.primaryLanguage = { $in: primaryLanguage.split(",") };
        }


        let sortParam = {};

        switch (sort) {
            case "price-lowtohigh":
                sortParam.pricing = 1;
                break;
            case "price-hightolow":
                sortParam.pricing = -1;
                break;
            case "title-atoz":
                sortParam.title = 1;
                break;
            case "title-ztoa":
                sortParam.title = -1;
                break;
            default:
                sortParam.pricing = 1;
                break;
        }

        const getAllCourses = await Course.find(filters).sort(sortParam)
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
            msg: error.message,
        })
    }
}


const getCourseBuyStudent = async (request, responce) => {
    try {
        const { id } = request.params

        const allCourse = await Course.find()

        const boughtCourseStudent = allCourse.filter((course) => {
            return course.students.find((student) => student.studentId === id)
        })

        return responce.json({
            success: true,
            data: {
                count: boughtCourseStudent.length,
                boughtCourseStudent
            }
        })

    } catch (error) {
        return responce.json({
            success: false,
            msg: error.message,
        })
    }
}


const checkCourseBoughtOrNot = async (request, responce) => {
    try {
        const { courseId, studentId } = request.params

        const course = await Course.findOne({ _id: courseId })

        const index = course.students.findIndex(
            (student) => student.studentId == studentId
        );

        if (index != -1) {
            return responce.json({
                success: true,
                msg: "student have bought this course"
            })
        }else{
            return responce.json({
                success: false,
                msg: "student have not bought this course"
            })
        }
    } catch (error) {
        return responce.json({
            success: false,
            msg: error.message
        })
    }
}


export { getAllCourse, getCourseById, getCourseBuyStudent, checkCourseBoughtOrNot }