import { courseCurriculumInitialFormData, courseLandingInitialFormData } from '@/config'
import axios from 'axios'
import React, { createContext, useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'



export const InstructorState = createContext(null)


function InstructorContext({ children }) {

  const [courseLandingFormData, setCourseLandingFormData] = useState(courseLandingInitialFormData)
  const [courseCurriculamFormData, setCourseCurriculamFormData] = useState([
    { ...courseCurriculumInitialFormData }
  ]);
  const [allCourse, setAllCourse] = useState([])


  const addLecture = () => {
    setCourseCurriculamFormData([
      ...courseCurriculamFormData,
      { ...courseCurriculumInitialFormData }
    ]);
  };


  const handleInitailOnChange = (title, currentIndex) => {
    let cpyCourseCurriculamFormData = [...courseCurriculamFormData]
    let currenData = cpyCourseCurriculamFormData[currentIndex]
    cpyCourseCurriculamFormData[currentIndex] = { ...currenData, title: title }
    setCourseCurriculamFormData([...cpyCourseCurriculamFormData])
  }

  const handleOnFreePreview = (currentValue, currentIndex) => {
    let cpyCourseCurriculamFormData = [...courseCurriculamFormData]
    let currenData = cpyCourseCurriculamFormData[currentIndex]
    cpyCourseCurriculamFormData[currentIndex] = { ...currenData, freePreview: currentValue }
    setCourseCurriculamFormData([...cpyCourseCurriculamFormData])
  }


  // const handleUploadVideo = async (event, currentIndex) => {
  //   const selectecFile = event.target.files[0]
  //   if (selectecFile) {
  //     const videFormData = new FormData()
  //     videFormData.append("file", selectecFile)
  //     const responce = await axios.post("http://localhost:5000/api/v1/media/upload", videFormData)
  //     console.log(responce.data)
  //     if (responce.data.success) {
  //       console.log(responce.data.data.url)
  //       let url = responce.data.data.url
  //       let cpyCourseCurriculamFormData = [...courseCurriculamFormData]
  //       let currenData = cpyCourseCurriculamFormData[currentIndex]
  //       cpyCourseCurriculamFormData[currentIndex] = { ...currenData, videoUrl: url }
  //       setCourseCurriculamFormData([...cpyCourseCurriculamFormData])
  //     }
  //   }
  // }


  const navigate = useNavigate()


  const handleUploadVideo = async (event, currentIndex) => {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;

    const videoFormData = new FormData();
    videoFormData.append("file", selectedFile);

    try {
      const response = await axios.post("http://localhost:5000/api/v1/media/upload", videoFormData);
      console.log(response.data);

      if (response.data.success) {
        const url = response.data.data.url;
        console.log(url);
        setCourseCurriculamFormData(prev => {
          const updated = [...prev];
          updated[currentIndex] = { ...updated[currentIndex], videoUrl: url };
          return updated;
        });
      }
    } catch (error) {
      console.error("Error uploading video:", error);
    }
  };

  const handleImageChange = async (e) => {
    const selectdFile = e.target.files[0]
    console.log(selectdFile)
    const formData = new FormData()
    formData.append("file", selectdFile)
    const responce = await axios.post("http://localhost:5000/api/v1/media/upload", formData)
    console.log(responce)
    if (responce.data.success) {
      let url = responce.data.data.url
      setCourseLandingFormData({ ...courseLandingFormData, image: url })

    }
  }


  const handlecreateCourse = async (instructorId, instructorName) => {
    const formData = {
      instructorId,
      instructorName,
      date: new Date(),
      ...courseLandingFormData,
      students: [],
      curriculam: courseCurriculamFormData,
      isPublished: true
    }

    const responce = await axios.post("http://localhost:5000/api/v1/instructor/course/addCourse", formData)
    console.log(formData)
    console.log(responce)
    if (responce.data.success) {
      toast(responce.data.msg)
      setCourseCurriculamFormData([{ ...courseCurriculumInitialFormData }])
      setCourseLandingFormData(courseLandingInitialFormData)
      handlFetchAllCouse()
      navigate("/instructor")
    } else {
      toast(responce.data.msg)
    }
  }

  useEffect(() => {
    console.table(courseCurriculamFormData)
  }, [courseCurriculamFormData])


  useEffect(() => {
    console.log(courseLandingFormData)
  }, [courseLandingFormData])


  const handlFetchAllCouse = async () => {
    const responce = await axios.get("http://localhost:5000/api/v1/instructor/course/getAllCourse")
    console.log(responce.data.data.getAllCourses)
    setAllCourse(responce.data.data.getAllCourses)
  }


  const handleDeleteLecture = (indexToBeDeleted) => {
    let cpyCourseCurriculamFormData = [...courseCurriculamFormData]
    cpyCourseCurriculamFormData = cpyCourseCurriculamFormData.filter((item, index) => {
      return index != indexToBeDeleted
    })
    setCourseCurriculamFormData([...cpyCourseCurriculamFormData])
    toast("Lecture Deleted Successfully")
  }

  const handleDeleteCourse = async (courseId) => {
    const responce = await axios.delete(`http://localhost:5000/api/v1/instructor/course/deleteCourseById/${courseId}`)
    console.log(responce)
    if (responce.data.success) {
      toast("Course Deleted Successfully")
      handlFetchAllCouse()
    }
  }

  const updateCourseById = async (id) => {
    try {
      const formData = {
        date: new Date(),
        ...courseLandingFormData,
        students: [],
        curriculam: courseCurriculamFormData,
        isPublished: true
      }
      const responce = await axios.put(`http://localhost:5000/api/v1/instructor/course/updateCourseById/${id}`, formData)
      console.log(responce)
      if (responce.data.success) {
        toast(responce.data.msg)
        handlFetchAllCouse()
        navigate("/instructor")
      }
    } catch (error) {
      console.log(error.message)
    }
  }


  useEffect(() => {
    handlFetchAllCouse()
  }, [])
  return (
    <>
      <InstructorState.Provider
        value={{
          courseLandingFormData,
          setCourseLandingFormData,
          addLecture,
          courseCurriculamFormData,
          handleInitailOnChange,
          handleOnFreePreview,
          handleUploadVideo,
          handleImageChange,
          handlecreateCourse,
          handlFetchAllCouse,
          allCourse,
          handleDeleteLecture,
          handleDeleteCourse,
          setCourseCurriculamFormData,
          updateCourseById
        }}
      >
        {children}
      </InstructorState.Provider>
    </>
  )
}

export default InstructorContext