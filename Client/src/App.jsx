import { Route, Routes } from "react-router-dom"
import { Toaster } from "sonner"
import InstructorDashboard from "./pages/Instructor/InstructorDashboard"
import HomePage from "./pages/Student/HomePage"
import RouteGuard from "./Route-Guard/RouteGuard"
import { useContext } from "react"
import { AuthState } from "./Context/AuthContext"
import AuthPage from "./pages/Auth/AuthPage"
import InstructorCreateCourse from "./components/Instructor/InstructorCreateCourse"
import StudentLayout from "./components/Student/StudentLayout"
import StudentCourse from "./pages/Student/StudentCourse"
import CourseDetails from "./pages/Student/CourseDetails"
import MyCourse from "./pages/Student/MyCourse"
import CourseProgress from "./pages/Student/CourseProgress"

function App() {

  const { auth } = useContext(AuthState)

  return (
    <>
      <Routes>
        <Route path="/auth" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<AuthPage />} />} />
        <Route path="/" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<StudentLayout />} />}>
          <Route path="" element={<HomePage />} />
          <Route path="courses" element={<StudentCourse />} />
          <Route path="student-course-details/:id" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<CourseDetails />} />} />
          <Route path="my-Course" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<MyCourse/>} />} />
          <Route path="course-progress/:id" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<CourseProgress/>} />} />
        </Route>
        <Route path="/instructor" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<InstructorDashboard />} />} />
        <Route path="/instructor-create-course" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<InstructorCreateCourse />} />} />
        <Route path="/instructor-update-course/:id" element={<RouteGuard authanticated={auth.authanticated} user={auth.user} element={<InstructorCreateCourse/>} />} />
      </Routes>
      <Toaster />
    </>
  )
}

export default App
