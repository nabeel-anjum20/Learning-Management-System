import React, { useContext, useEffect, useState } from 'react'
import VideoPlayer from '@/components/instructor/VideoPlayer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, Globe, PlayCircle, Lock } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { StudentStates } from '@/Context/StudentContext'
import { AuthState } from '@/Context/AuthContext'
import CourseDetailsSkeleton from '@/components/Student/CourseDetailsSkeleton'

function CourseDetails() {
  const { id } = useParams()
  const { fetchCourseDetailsById, CourseDetails, createOrder , isLoading } = useContext(StudentStates)
  const { auth } = useContext(AuthState)
  const [getFreePreviewUrl , setGetPreviewUrl] = useState("")

  useEffect(() => {
    if (id) {
      fetchCourseDetailsById(id)
    }
  }, [id])

  useEffect(()=>{
    let cpyFreePreviwUrlDetails = CourseDetails != null ? CourseDetails?.curriculam?.find((item)=> item.freePreview) : -1
    setGetPreviewUrl(cpyFreePreviwUrlDetails?.videoUrl)
  },[CourseDetails])
  


  const handlePlaceOrder = () => {
    const formData = {
      userId:auth.user._id,
      userName:auth.user.userName,
      userEmail:auth.user.userEmail,
      orderStatus:"Fulfilled",
      paymentMethod:"Paypal",
      paymentStatus:"confirmed",
      orderDate:new Date(),
      payerId:"payer_654321987",
      paymentId:"pay_789456123", 
      instructorId:CourseDetails.instructorId,
      instructorName:CourseDetails.instructorName,
      courseId:CourseDetails._id,
      courseTitle:CourseDetails.title,
      courseImage:CourseDetails.image,
      coursePricing:CourseDetails.pricing
    }
    console.log(formData)
    createOrder(formData)
  }

  return (
    <>
     {
      isLoading ? <CourseDetailsSkeleton/> :  <div className='mx-auto p-4'>
      <div className='bg-gray-900 text-white p-8 rounded-t-lg'>
        <h1 className='text-3xl font-bold mb-4'>{CourseDetails?.title}</h1>
        <p className='text-xl mb-4'>{CourseDetails?.subtitle}</p>
        <div className='flex items-center space-x-4 mt-2 text-sm'>
          <span>Created By {CourseDetails?.instructorName}</span>
          <span>Created On {CourseDetails?.date?.substring(0, 10)}</span>
          <span className='flex items-center'>
            <Globe className='mr-1 h-4 w-4' />
            {CourseDetails?.primaryLanguage}
          </span>
          <span>{CourseDetails?.students?.length || 0} {CourseDetails?.students?.length > 1 ? "Students" : "Student"}</span>
        </div>
      </div>

      <div className='flex flex-col md:flex-row gap-8 mt-8'>
        <main className='flex-grow'>
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>What you'll Learn</CardTitle>
              <CardContent>
                <ul className='grid grid-cols-1 md:grid-cols-2 gap-2 mt-2'>
                  {
                    CourseDetails?.objectives?.split(",")?.map((obj, index) => (
                      <li key={index} className='flex items-start'>
                        <CheckCircle className='mr-2 h-5 w-5 text-green-500 flex-shrink-0' />
                        <span>{obj}</span>
                      </li>
                    ))
                  }
                </ul>
              </CardContent>
            </CardHeader>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Course Description</CardTitle>
              <CardContent>
                {CourseDetails?.description}
              </CardContent>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Course Curriculum</CardTitle>
            </CardHeader>
            <CardContent>
              <ul>
                {
                  CourseDetails?.curriculam?.map((cur, index) => (
                    <li key={index} className='flex items-center mb-4'>
                      {cur?.freePreview ? <PlayCircle className='mr-2 h-4 w-4' /> : <Lock className='mr-2 h-4 w-4' />}
                      <span>{cur?.title}</span>
                    </li>
                  ))
                }
              </ul>
            </CardContent>
          </Card>
        </main>

        <aside>
          <Card>
            <CardContent>
              <div className='aspect-video mb-4 rounded-lg flex items-center justify-center'>
                <VideoPlayer url={getFreePreviewUrl} />
              </div>
              <div className='mb-4'>
                <span className='text-3xl font-bold'>
                  $ {CourseDetails?.pricing}
                </span>
              </div>
              <Button className="w-full" onClick={handlePlaceOrder}>Buy Now</Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
    }
    </>
  )
}

export default CourseDetails