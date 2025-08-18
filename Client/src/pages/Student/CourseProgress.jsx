import VideoPlayer from '@/components/instructor/VideoPlayer'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tabs } from '@radix-ui/react-tabs'
import { Check, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import React, { useState, useEffect, useContext } from 'react'
import Confetti from 'react-confetti'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from '@/components/ui/label'
import { useNavigate, useParams } from 'react-router-dom'
import { StudentStates } from '@/Context/StudentContext'
import { AuthState } from '@/Context/AuthContext'


function CourseProgress() {
  const [isSidebarOpen, setSidebarOpen] = useState(true)
  const [showConfeti, setShowConfeti] = useState(false)
  const [showCourseCompletedDialog, setShowCourseCompletedDialog] = useState(false)
  const [currentLectureIndex, setCurrentLectureIndex] = useState(0)
  const [allowRewatch , setAllowRewatch] = useState(false)

  const { fetchCurrentProgress, studenProgressDetail , handleLectureComplete , resetLectureProgress } = useContext(StudentStates)
  const { auth } = useContext(AuthState)
  const navigate = useNavigate()
  const { id } = useParams()

  const { course = {}, progressDetails = [], completed = false } = studenProgressDetail || {}

  const handleOnRewatchClick = () => {
    setAllowRewatch(true)
    setCurrentLectureIndex(0)
    setShowCourseCompletedDialog(false)
    setShowConfeti(false)
    if(id && auth?.user?._id)
      resetLectureProgress(id , auth.user._id)
  }

  useEffect(() => {
    if (showCourseCompletedDialog) {
      setShowConfeti(true)
    }
    const timeout = setTimeout(() => {
      setShowConfeti(false)
    }, 10000)
    return () => clearTimeout(timeout)
  }, [showCourseCompletedDialog])

  useEffect(() => {
    if (id && auth?.user?._id) {
      fetchCurrentProgress(id, auth.user._id)
    }
  }, [id, auth?.user?._id])

  
  const markCurrentLectureComplete = () => {
    const currentLecture = progressDetails[currentLectureIndex];
    if (!currentLecture) return;

    handleLectureComplete(id, auth.user._id, currentLecture._id);
  };


  useEffect(() => {
    if (completed) {
      setShowCourseCompletedDialog(true);
    }else{
      setAllowRewatch(false)
    }
  }, [completed]);


  return (
    <>
      <div className='flex flex-col min-h-screen bg-[#1c1d1f] text-white'>
        {/* Header */}
        <div className='flex items-center justify-between h-16 px-4 bg-[#1c1d1f] border-b border-gray-700'>
          {showConfeti && <Confetti />}
          <div className='flex items-center space-x-4 touch-manipulation'>
            <Button variant="ghost" onClick={() => navigate("/my-Course")}>
              <ChevronLeft className='h-4 w-4 mr-2' />
              Back To My Courses Page
            </Button>
            <h1 className='text-lg font-bold hidden md:block'>{course?.title || "Course Title"}</h1>
          </div>
          <Button variant="ghost" onClick={() => setSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <ChevronRight /> : <ChevronLeft />}
          </Button>
        </div>

        {/* Body */}
        <div className='flex flex-1 overflow-hidden relative'>
          {/* Video Area */}
          <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? "mr-[400px]" : ""}`}>
            {completed && !allowRewatch ? (
              <div className='flex items-center justify-center h-[60vh] text-xl text-red-500 font-bold'>
                Please click "Rewatch Course" to start videos again.
              </div>
            ) : (
              <VideoPlayer
                url={progressDetails[currentLectureIndex]?.videoUrl}
                onEnded={markCurrentLectureComplete}
              />
            )}
            <div className='p-6 bg-[#1c1d1f]'>
              <h2 className='text-2xl font-bold mb-2'>
                {progressDetails[currentLectureIndex]?.title || "Loading..."}
              </h2>
            </div>
          </div>

          {/* Sidebar */}
          <div
            className={`fixed top-16 right-0 bottom-0 w-[400px] bg-[#1c1d1f] border-l border-gray-700 transition-transform duration-300 z-10
            ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}`}
          >
            <Tabs className='h-full flex flex-col' defaultValue='content'>
              <TabsList className="grid bg-[#1c1d1f] w-full grid-cols-2 p-0 h-14">
                <TabsTrigger value="content" className="text-black rounded-none h-full">Course Content</TabsTrigger>
                <TabsTrigger value="overview" className="text-black rounded-none h-full">Overview</TabsTrigger>
              </TabsList>

              {/* Course Content */}
              <TabsContent value="content">
                <ScrollArea className="h-full">
                  <div className='p-4 space-y-4'>
                    {progressDetails.map((lecture, index) => {
                      const isDisabled = completed && !allowRewatch;
                      return (
                        <div
                          key={lecture._id}
                          className={`flex items-center space-x-2 text-sm font-bold cursor-pointer
                            ${index === currentLectureIndex ? "text-yellow-400" : "text-white"}
                            ${isDisabled ? "opacity-50 pointer-events-none" : ""}
                          `}
                          onClick={() => {
                            if (!isDisabled) setCurrentLectureIndex(index);
                          }}
                        >
                          {lecture.completed ? (
                            <Check className='h-4 w-4 text-green-500' />
                          ) : (
                            <Play className='h-4 w-4' />
                          )}
                          <span>{lecture.title}</span>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </TabsContent>

              {/* Overview */}
              <TabsContent value="overview">
                <ScrollArea className="h-full">
                  <div className='p-4'>
                    <h2 className='text-xl font-bold mb-4'>About This Course</h2>
                    <p className='text-gray-400'>{course?.description}</p>
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Course Completion Dialog */}
      {completed &&  (
        <Dialog open={showCourseCompletedDialog} onOpenChange={setShowCourseCompletedDialog}>
          <DialogContent className={"sm:w-[425px]"}>
            <DialogHeader>
              <DialogTitle>Congratulations!</DialogTitle>
              <DialogDescription className={"flex flex-col gap-3"}>
                <Label>You have completed this course</Label>
                <div className='flex flex-row gap-3'>
                  <Button onClick={() => navigate("/my-Course")}>My Courses Page</Button>
                  <Button onClick={handleOnRewatchClick}>Rewatch Course</Button>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}

export default CourseProgress
