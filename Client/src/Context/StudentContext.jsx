import axios from 'axios'
import React, { createContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'


export const StudentStates = createContext(null)

function StudentContext({ children }) {


    const navigate = useNavigate()

    const [courses, setAllCourse] = useState([])
    const [CourseDetails, setCourseDetails] = useState({})
    const [studentCourseBuy, setStudentCourseBuy] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [studenProgressDetail, setStundentProgressDetail] = useState({})
    const fetchAllCourses = async (filters, sort) => {

        const query = new URLSearchParams({ ...filters, sort })
        try {
            const response = await axios.get(`http://localhost:5000/api/v1/student/course/getAllCourse?${query}`)
            setAllCourse(response.data.data.getAllCourses)
        } catch (error) {
            console.log(error.message)
        }
    }


    const fetchCourseDetailsById = async (id) => {
        try {
            setIsLoading(true)
            const response = await axios.get(`http://localhost:5000/api/v1/student/course/getCourseDetailsById/${id}`)
            console.log(response.data.data)
            setCourseDetails(response.data.data)
        } catch (error) {
            console.log(error.message)
        } finally {
            setIsLoading(false)
        }
    }


    const createOrder = async (formData) => {
        try {
            const responce = await axios.post("http://localhost:5000/api/v1/student/order/create-order", formData)
            toast(responce.data.msg)
        } catch (error) {
            console.log(error.message)
        }
    }


    const fetchCourseBuyStudent = async (studentId) => {
        try {
            const responce = await axios.get(`http://localhost:5000/api/v1/student/course/getStudentBuyACourse/${studentId}`)
            console.log(responce.data.data.boughtCourseStudent)
            setStudentCourseBuy(responce.data.data.boughtCourseStudent)
        } catch (error) {
            console.log(error.message)
        }
    }


    const checkIfCourseIsBoughtOrNot = async (courseId, studentId) => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/v1/student/course/purchase-info/${courseId}/${studentId}`)
            console.log(data)
            if (data.success) {
                navigate(`/course-progress/${courseId}`)
            } else {
                navigate(`/student-course-details/${courseId}`)
            }
        } catch (error) {

        }
    }

    const fetchCurrentProgress = async (courseId, userId) => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/v1/student/course-progress/get/${courseId}/${userId}`)
            setStundentProgressDetail(data)
        } catch (error) {
            console.log(error.message)
        }
    }

    const handleLectureComplete = async (courseId, userId, lectureId) => {
        try {
            const response = await axios.post(
                `http://localhost:5000/api/v1/student/course-progress/marked-progress/${courseId}/${userId}/${lectureId}`
            )
            console.log(response.data)

            await fetchCurrentProgress(courseId, userId)
        } catch (err) {
            console.error(err.message)
        }
    }

    const resetLectureProgress = async (courseId, userId) => {
        try {
         const responce = await axios.put(`http://localhost:5000/api/v1/student/course-progress/rewatch-progress/${courseId}/${userId}`);
         console.log(responce)
            fetchCurrentProgress(courseId, userId);
        } catch (err) {
            console.error("Reset failed:", err);
        }
    };


    return (
        <>
            <StudentStates.Provider
                value={{
                    courses,
                    fetchAllCourses,
                    fetchCourseDetailsById,
                    CourseDetails,
                    createOrder,
                    fetchCourseBuyStudent,
                    studentCourseBuy,
                    checkIfCourseIsBoughtOrNot,
                    isLoading,
                    fetchCurrentProgress,
                    studenProgressDetail,
                    handleLectureComplete,
                    resetLectureProgress
                }}
            >
                {children}
            </StudentStates.Provider>
        </>
    )
}

export default StudentContext